# "Right Ear" (ASK INTO THEIR RIGHT EAR: need a favor? ask into their RIGHT ear. In loud nightclubs, researchers made a small request into strangers' right or left ear; people said YES more often to the RIGHT ear. THE TWIST: your right ear wires mostly to the LEFT side of your brain, the side scientists link to saying yes): build brief (shared by all agents)

Comp **RightEarShort** (src/videos/rightear, RightEar.tsx), 1440x2560 render (comp 1080x1920, `--scale 1.3333`), 30 fps, **TOTAL 709
frames = 23.633 s**, mix **exactly 1134400 samples @ 48 kHz**. Voice /home/user/rightear-short/voice/{voice.wav, words.json} (22.63 s, 63
words, the 0.8 s pause already in it before "Now"; IGNORE the *_raw files). Output /home/user/rightear-short/right_ear_2k.mp4 via
**out/runrightear.sh** (chunks out/chunks_rightear, seams on the cuts 0 / 108 / 389 / 545 / 709).

The standard is /home/user/templates/director_standard.txt, including its CHANNEL UPDATE. Its **OVERRIDE wins: the watermark, the captions
and the "Follow for more weird body facts" ending STAY.** The story.ts header is part of this brief (it says everything below in more detail).
Mirrors "Blink Blackout" (BLINK_BRIEF.md) + "Song Chills": the same kit, pipeline, sandboxes and rules.
**Other agents are working on "Blink Blackout": never touch src/videos/blink or src/sandboxes/bl_*, and never pkill chrome.**

## THE CHANNEL UPDATE (twelfth use, after "Blink Blackout")
1. **HOOK TEXT (lead-owned, DONE, wired in RightEar.tsx exactly like blink): "ASK INTO / THEIR RIGHT / EAR"** ("EAR" yellow), THREE lines,
   `HOOK_SIZE 140`, `HOOK_WORD_GAP 0.2` em. **Fully visible ON FRAME 0** (punch-in, never a fade-in), the key word punches on "right" 63
   (HOOK_PULSE), gone by **HOOK_OUT 80**. Top HOOK_TOP .125, bottom ~**HOOK_BOTTOM .345**.
   **Everyone: nothing important under it 0-80**: BOTH faces, BEAN's cupped hand, the RIGHT arrow sign + its pole below **HOOK_CLEAR_Y .37**
   in C1hook. No face, sun or sign behind the letters. Captions are off 0-98 (CAP_OFF; captions start with "Scientists" 108).
2. **LENGTH 23.6 s**, 4 shots, 3 hard cuts (108, 389, 545), a gag on every key word. The pause (346-389) is the only breath.
3. The thumbnail is the TikTok cover (not part of this build).

## CHANNEL SAFETY (the HIGHEST priority, above everything else; every earlier QA lesson is binding)
- **No obscene hand pose in ANY frame, blends and flips included. Never a lone upright middle finger.** Every arm turn through edge-on uses
  cast.ts **safeTurn** + shortest-path wrist blends. Blend finger poses PER JOINT, all four fingers together.
- **No point is planned.** If anyone ever extends a finger: a CLEAR 3/4 INDEX (index straight, the other three CURLED, the THUMB VISIBLE) at
  chest / shoulder height, `safeTurn(A, dir, true)`.
- **Hand vocabulary:** OPEN; **the CUP** (a relaxed curved hand beside the mouth at HEAD height, fingers together: the whisper); GRIP (BEAN's
  phone + the charger at chest height, the FOLLOW pole at CHEST height, the scientist's clipboard at chest height, the strangers' SODA CUPS
  (lid + straw) at chest height, the YES worker's round-handled rubber stamp at HIS chest height over his tall desk); PRESENT (a flat open palm
  at chest height); REST. Nothing else.
- **THE WHISPER (shots 1, 2, 4):** the asker stands BESIDE the listener (never behind his hips), the hand cupped beside his mouth at head
  height on the listener's side, the heads a HAND'S WIDTH apart (never touching: no kissing read). The scientist leans the same way.
- **Nothing lewd or phallic.**
  - Short, bent arms with SLEEVES (BEAN's teal bomber, the friend's coral sweatshirt, the lab coat, the strangers' long sleeves, the
    workers' cardigans). **No long tan arm curves:** clamp every IK reach (0.7 x upper arm <= forearm <= 1.0 x upper arm). Out of reach ->
    TELL THE LEAD.
  - **Hands never pass in front of anyone's lower belly, hips or crotch; transitions travel at chest height or above. No hands in laps.**
    The workers STAND behind TALL desks whose tops are at their chests (the solid desk front hides their hips).
  - **NOTHING stick- or knob-shaped is ever held or gripped at belly / hip height:** the FOLLOW pole + the stamp handle at chest height; the
    charger is a cute rounded brick with NO cable; the scoreboard runs by itself (no lever, no handle); no magnifiers, telescopes, mic stands.
  - **No tube-, worm-, cable-, ribbon-like fx. THE EAR -> BRAIN "WIRING" is a glowing DOTTED PATH of separate round sparkle-dots + tiny
    4-point sparkles with gaps (pathAt), NEVER a line, cable, tube or hose.** The "psst" is a few sparkle-dots, never a stream or breath cloud.
  - **No tongue anywhere. No nose-picking.**
- **NO smoking, cigarettes, alcohol or drinks that read as alcohol** (the study's request was a cigarette: we show a phone CHARGER). Soda cups
  with lids + straws only, at chest height. The club is a cheerful ALL-AGES dance club.
- **Eyes stay CUTE CARTOON EYES** (never bloodshot, veiny, pin-pupil or realistic; simple cartoon lids with a few lashes). **Ears are simple
  cute cartoon ears** (never anatomical). The meme's eyes are open + level, never half-lidded.
- **NEVER stage a character directly behind another's hips** (BEAN BESIDE the friend; the scientist BETWEEN the strangers, not behind; the
  dancers spread around the floor, never behind a foreground hip line; one worker per room).
- **Arms never cross faces.** The cup stays beside the mouth on the listener's side, never over the mouth / face; the phone + charger at
  chest height; FOLLOW screen-left beside his head; the clipboard below the scientist's chin.
- **Faces are never cropped** (every camera, every glide).
- Generic people only. No logos, brands, real people or real app / platform UI (the phone shows only a battery glyph). Spelling exactly as in
  fx.ts's text list.

## THE FACT (everyone must understand it)
1. **In noisy nightclubs, researchers made a small request into a stranger's RIGHT or LEFT ear; requests into the RIGHT ear got a yes
   significantly more often** (Marzoli & Tommasi, *Naturwissenschaften* 2009; the original request was a cigarette: we show a charger).
2. **Sound from the right ear is processed mostly by the LEFT hemisphere** (contralateral dominance; Kimura 1961; dichotic listening, Hugdahl).
3. **THE TWIST:** the authors link the effect to the left hemisphere's role in "approach" behaviour = saying yes. We show it as a request card
   flying in through the RIGHT EAR window of the friend's head, along a sparkle-dot path ACROSS into the LEFT room, where the YES worker
   stamps it "YES!".

How we show it:
- **THE STREET (shots 1 + 4 = THE LOOP):** golden hour outside a club. BEAN (screen-left) beside his FRIEND (screen-right). Frame 0: BEAN
  leaning in, his LEFT hand CUPPED beside his mouth, a few "psst" sparkle-dots drifting into the friend's RIGHT ear, a cheeky grin; his phone
  (EMPTY battery) in his right hand; the glowing **RIGHT ARROW SIGN** on its pole, its arrowhead pointing down at the friend's right ear.
  **"favor?" 10:** BEAN shows the dead phone, puppy eyes; the friend raises a brow. **"right ear" 63-71:** the arrow lights back up ("RIGHT"
  settled ON 63), BEAN leans in again, psst, the friend's ear wiggles, he smiles. HARD CUT.
- **THE CLUB (shot 2):** a cheerful neon dance club. THE SCIENTIST (lab coat, clipboard) between STRANGER B (screen-left) and STRANGER A
  (screen-right), dancers bopping. "asked" 165: he leans to A's RIGHT ear, a mint **"R"** tag; **"favor" 204: a bubble with a CHARGER icon +
  "?"**; **"right ear" 255: "R" settled**; **THE SCOREBOARD** ("LEFT EAR" | "RIGHT EAR") on the back wall: **"yes" 295: the RIGHT EAR bar
  SHOOTS UP + ding**, A beams + nods; **"left" 333: he asks B's LEFT ear, a coral "L", the LEFT EAR bar stays short with a sad face**, B shrugs
  "meh". THE PAUSE: dancers bop, the sad face sighs. HARD CUT.
- **INSIDE THE FRIEND'S HEAD (shot 3):** two cosy brain-half rooms seen from behind his eyes (screen-left = his LEFT room). **"Now" 389: the
  LEFT room's neon "YES" sign FLICKS ON** (the turn's light cause, pink-gold light floods in). **"right ear" 444-452:** a request card
  (charger + "?") squeezes in through the RIGHT EAR window in the right side wall; **"wires" 458 -> "left side" 486-493:** it flies along the
  glowing DOTTED sparkle path, over the low partition through a little bridge (THE CROSSING ~475), past the shrugging right worker, and lands
  beside the YES worker; **"brain" 506: STAMP "YES!"**, the neon pulses, he dances. HARD CUT.
- **THE PEAK (shot 4):** back on the street. BEAN whispers into the friend's right ear (psst 552-576), the friend beams **"YES!" (bubble
  settled ON 591)** and hands over the charger (602); **THE MEME 591-618**: BEAN to the lens, the EYEBROW WIGGLE, the battery fills.
  **FOLLOW 619**, POOF 676-684, BEAN leans back in with the cup + psst = frame 0 (THE LOOP).

## THE 4 RULES (the channel's, binding)
1. **SCRIPT:** strange fact first ("Need a favor? Ask into their right ear."), ONE explanation ("Scientists went into loud nightclubs and asked
   strangers for a small favor. Said into the right ear, people said yes more often than into the left."), ONE twist ("Now the weird part.
   Your right ear wires mostly to the left side of your brain..."), the peak ("...the side scientists link to saying yes."), follow.
2. **CAMERA:** 3 hard cuts (108, 389, 545) + the loop glide. Travel, LAND, then the key word on a STILL camera:
   - **favor 10, right ear 63-71, Scientists 108, nightclubs 146, favor 204, right ear 255-263, yes 295, left 333, Now 389, right ear 444-452,
     wires 458, left side 486-493, brain 506, saying yes 582-591, Follow 619, facts 660.**
   - Glides >= 18 frames, eased, never a whip, never through a wall, prop or character (first pass: C1hook -> C1pair 28-48; C2floor ->
     C2board 210-232; C3wide -> C3left 456-480 (travels with the card); C4meme -> C1hook 676-698).
3. **LIGHT:** low sun, long shadows, blue shade, haze.
   - **Street "golden" (1 + 4 = THE LOOP):** the LOW sun from the back-left down an open side avenue (STREET_SUN_BEARING 240 / EL 7): warm
     rims + side light, long shadows across the pavement, blue shade, warm haze + motes. **THE SUN DISC in frame in at least one camera**
     (cam pass: C4meme or C1pair; never in the watermark corner, behind the hook letters, a face, the arrow sign or a label).
   - **THE CLUB "club" (2):** soft neon glows (a note, a star: no words), coloured light POOLS, a few round FEATHERED spots, the mirror ball's
     soft speckles, the glowing dance-floor tiles, the scoreboard's bars glowing. **No lasers, no hard shaft lines.**
   - **THE HEAD "headdim" -> "yesneon" (389-397) with a VISIBLE cause:** dim at 389 (a cosy dusk-blue room, a faint warm glow from two small
     eye windows high in the back wall: the low sun outside, HEAD_SUN 262 / 8); **THE NEON "YES" SIGN flicks on 389-397** (one soft dip
     392-393, never a strobe): warm pink-gold floods the LEFT room and spills over the partition. Cause + effect in ONE frame (C3wide ON 389).
4. **FACES:** one feeling per line. **THE MEME only at 591-618: "THE EYEBROW WIGGLE"** (memeAt): BEAN turns straight to the LENS, a
   closed-mouth SMUG SMIRK (one corner up), eyes open + level (cute, round), BOTH BROWS BOUNCE UP-DOWN TWICE (596-612, on the "ba-dum-tss"), a
   tiny tilt; the charger held up at chest height in his left hand (never across his face), the battery filling in his right. NOT a wink, NOT
   a side-eye, NOT half-lidded, NOT a chew, NOT an "O" mouth, NOT the staring contest / suspicious squint (blink).

## Lessons (binding; BLINK + every earlier QA)
- **SAFETY first.** Check every hand pose AND every in-between at 0.4: the CUP (0-8, 42-52, 545-586, 694-709), the phone show (3-40), the
  scientist's lean + cup (165-218, 240-274, 312-344), the strangers' cups (108-389), the stamp lift + slam (494-514), the right worker's shrug
  (476-494), the charger hand-off (592-610), FOLLOW in the right fist (619-684), the poof -> cup (676-709).
- **No 1-frame pops / flips.** Pop-ins scale from 0 (the R / L tags, the favor bubble, the card, "YES!" (stampAt), the friend's bubble
  (settleAt), the charger, FOLLOW). The POOF shrinks the WHOLE sign + pole uniformly. The neon eases on (one soft dip, never a strobe). The
  charger changes hands on ONE frame (602) at ONE spot (drawn once).
- **Hands sit ON their contact points:** the phone (cast `phonePt`), the FOLLOW pole (cast `signAt`), the stamp on the card (cast_re_chars
  `stampPt` == story REQ_END), the desks (body `deskTopAt`). The gripping hand draws IN FRONT. Never offset locally.
- **Gags must READ at phone size, strong contrast; labels SETTLED on their key word (no scaling / motion ON the word frame):** every label
  >= 6 % of the frame height: "RIGHT" 63 (C1pair), "R" 255 (C2board), "RIGHT EAR" / "LEFT EAR" 255-389 (C2board), the bars ON 295 / 333,
  "YES" neon + "LEFT" / "RIGHT" plates 389+ (C3wide), "YES!" stamp 506 (C3left), the friend's "YES!" 591 (C4meme), FOLLOW 619+. No partial
  words on holds.
- **Frame 0 is a scroll-stopper.** Both beans big, FULLY in frame, faces below the hook, the whisper (cup + psst dots), the cheeky grin, the
  glowing RIGHT arrow pointing at the ear. Motion from frame 1 (the dots drift, the grin fades, breathing, the arrow's chase bulbs).
- **Labels and signs appear only after the camera LANDS**, never over a face, never cut by a frame edge. Signs have poles.
- **The watermark corner stays CLEAR on EVERY frame:** top-left x < 560, y 170-320 at 1440x2560 (`inWatermark` for street shots 1/4,
  `inWatermarkClub` for 2, `inWatermarkHead` for 3). No sun, glint, neon, label or prop there.
- **Lighting rules:** no hard light-shaft or laser lines; no floating box sets (the street reaches a skyline down the avenue; THE CLUB and THE
  HEAD are closed rooms, the head's eye windows show the sky); every set has a VISIBLE light source (the sun disc; the club's neon + spots;
  the eye windows + THE "YES" NEON).
- **No dark disc / halo round heads. No haze veil over a face, a label or a sign.**
- **Long holds need secondary life:** breathing, the arrow's chase bulbs, motes, the dancers' bop (beatPh), the mirror ball speckles, the
  floor tiles, the sad face's sigh, the trail's travelling dots, the workers' small moves.
- **THE LOOP is seamless (708 -> 0).** 709 = 8 x 88.625 EXACTLY (CYC_P 88.625; BEAT_P 22.15625 = 81.24 BPM): periodic motion uses `cyc(f)` /
  `cycSin(f)` / `beatPh(f)` or is still at 0 and 709. `pair()` is never used in frame 0.

## Read first
- **Words:** voice/words.json -> **words.ts** (generated by src/videos/rightear/genwords.py). W / WF (start s / frames), WE / WEF (ends).
  Repeats suffixed: `favor2` (204), `right2` (255) `right3` (444), `ear2` (263) `ear3` (452), `yes2` (591), `left2` (486), `the5` (545),
  ... "facts." ends at frame 675.
- **Timeline + contracts: src/videos/rightear/story.ts.** Key everything off it. NEVER hard-code seconds. Header (CHANNEL UPDATE, RULES,
  SAFETY, the meme, the cast, places), BEAT, SHOTS, CUTS, LOOK_RAMPS, SUN_FROM, the state functions, the contract points, RE_PAL (+ BL_PAL /
  CH_PAL / ST_PAL aliases + the compat palettes the copied kits import), CAMS / KICKS / dofAt.
- **world.ts / RightEar.tsx (lead):** the pipeline. Props `noHook` / `noCaptions` / `noWatermark` switch overlays off for stills; `dbg` camera.
- **glyph.ts (lead):** `drawSparkle`, `drawDot`, `drawPlate`, `drawArrow`, `drawBubble`, `drawTag`, `drawStamp`, `drawCharger`, `drawBattery`,
  `drawSadFace`, `drawTicks`, `drawPoof`.
- **Placeholders:** every owned module is a LEAD PLACEHOLDER with a detailed BUILD header (the headers are part of this brief). BEAN is a rough
  standing card (no lids, no phone, no FOLLOW board yet); everyone else is a labelled placeholder bean with cartoon ears; sets / body / props
  draw grey boxes + labels; fx draws rough glyphs. The first-pass cameras are rough: frame against the CONTRACT points.
- **References (READ-ONLY):** the blink FINAL modules (src/videos/blink: sets_prom / sets_edit / sets_bltex, lightfx_place, body + body_bl*,
  props, cast + cast_bl_* , fx) and the chills / stare FINAL modules are the closest finished models; src/videos/ear (an earlier ear short:
  cartoon ears), src/videos/stare (sets_brain: a room inside a head). Copy what you reuse INTO your sandbox under your own prefix.

## Places (separate world offsets)
| place | offset | shots | what |
|---|---|---|---|
| STREET (golden hour) | (0,0,0) | 1, 4 | pavement, kerb KERB_Z 1.6; **BEAN** BEAN_L (-.34,0,.1) yaw .3, head ~BEAN_HEAD (-.32,1.32,.12); **FRIEND** FRIEND_L (.36,0,0) yaw -.15, head FRIEND_HEAD (.36,1.31,.02), **RIGHT EAR** FRIEND_EAR_R (.14,1.3,.02); **CLUB FACADE** z FACADE_Z -2, x FACADE_X0 -.9..FACADE_X1 9, FACADE_H 5.2, door CLUB_DOOR (1.7,0,-2), wordless neon note CLUB_NEON (1.7,2.75,-1.92); the side avenue screen-left (x < -.9) toward the sun; **RIGHT ARROW SIGN** pole ARROW_POLE (-.82,0,-.6) h ARROW_POLE_H 2.08, board ARROW_C (-.2,1.8,-.45) ARROW_W 1.0 x ARROW_H .34, tip ARROW_TIP (.3,1.6,-.35); sun 240 / 7 |
| CLUB | (1000,0,0) | 2 | x CL_X0 -4.2..CL_X1 4.2, z CL_BACK_Z -3.2..CL_FRONT_Z 6, ceiling CL_CEIL 4; **DANCE FLOOR** DANCE_C (0,0,-.9) 5 x 3.6; neon NEON_NOTE (-2.65,2.55) / NEON_STAR (2.65,2.55); MIRROR_BALL (0,3.55,-1.4); **SCOREBOARD** BOARD_C (0,2.55,-3.12) 2.2 x 1.6; **SCIENTIST** SCI_L (0,0,0); **STRANGER A** STR_A (.68,0,-.1) (screen-right), **B** STR_B (-.68,0,-.1); CLUB_SC .95; DANCERS (6); key 120 / 38 |
| HEAD (THE FRIEND'S HEAD) | (2000,0,0) | 3 | x HD_X0 -1.5..HD_X1 1.5, z HD_BACK_Z -2.2..HD_FRONT_Z 4.4, ceiling HD_CEIL 3.2; **PARTITION** x PART_X 0, back to PART_Z1 -.55, PART_H 1.45, PART_T .16; **BRIDGE** CROSS_C (0,1.82,-1.15); **EYE WINDOWS** EYE_WIN_C (±1.1,2.15,back) d .42; **RIGHT EAR WINDOW** EAR_WIN_C (1.5,1.6,-1) d .6 (right side wall); plates LEFT_SIGN_C (-.75,2.8) / RIGHT_SIGN_C (.75,2.8) .9 x .3; **"YES" NEON** YES_NEON_C (-.55,2.12) .62 x .3; **DESKS** LDESK_C (-1,0,-.85) / RDESK_C (.85,0,-.85) .7 x .42, top LDESK_Y .92; **WORKERS** LWORK_L (-1.05,0,-1.2) / RWORK_L (.85,0,-1.2) WORKER_SC .85; **PATH** PATH_PTS (ear window -> bridge -> REQ_END (-.42,1.3,-.8)), REQ_W .8 x REQ_H .56; sun 262 / 8 |

## Shot table
| id | frames | place / look | camera (first pass) | content |
|---|---|---|---|---|
| 1 | 0-108 | street / golden | **C1hook STILL 0-28** -> glide 28-48 -> **C1pair STILL 48-108** | THE HOOK: frame 0 = the whisper (cup + psst dots), cheeky grin, the empty phone, the RIGHT arrow lit; straightens 0-8; **"favor?" 10: the dead phone shown (battery glyph), puppy eyes**, the friend's raised brow; the arrow dims 6-14; leans back in 41-52; **arrow re-lights 54-62, "RIGHT" settled ON 63**; **"ear" 71: psst dots into his right ear, the ear wiggles, the arrow "boops"**, the friend smiles -> HARD CUT |
| 2 | 108-389 | club / club | **C2floor STILL 108-210** -> glide 210-232 -> **C2board STILL 232-389** | "Scientists" 108: the club, the scientist + the strangers + dancers; **"nightclubs" 146**; "asked" 165: lean to A's right ear, "R" 170-176; **"favor" 204: the charger bubble settled**; **"right ear" 255: "R" settled**, the RIGHT EAR column glows; **"yes" 295: the RIGHT EAR bar shoots up 284-292, settled 0.9 + ding**, A beams + nods; **"left" 333: lean to B's LEFT ear, "L" settled 323, the LEFT EAR bar 0.24 + the sad face**, B's "meh"; THE PAUSE 346-389: bop, sigh, nod -> HARD CUT |
| 3 | 389-545 | head / headdim -> **yesneon 389-397** | **C3wide STILL 389-456** -> glide 456-480 -> **C3left STILL 480-545** | **"Now" 389: THE "YES" NEON FLICKS ON**, the YES worker looks up at it; **"right ear" 444-452: the card squeezes in through the RIGHT EAR window**; **"wires" 458**: it flies along the sparkle-dot path, the right worker watches + shrugs; THE CROSSING ~475 (sparkle burst at the bridge); **"left side" 486-493: it lands at REQ_END**; the stamp lifts 494-500; **"brain" 506: STAMP "YES!" settled**, the neon pulses, the happy dance 512-545 -> HARD CUT |
| 4 | 545-709 | street / golden | **C4meme STILL 545-676** -> glide 676-698 -> **C1hook STILL 698-709** | BEAN whispers again (psst 552-576, the ear wiggles 572-580, the arrow boops 552); **"saying" 582: the friend's instant beam + the charger pops into his hand**; **"yes" 591: "YES!" bubble settled**; **THE MEME 591-618** (the eyebrow wiggle 596-612); the charger changes hands ON 602, the battery fills 600-612, phone + charger shrink away 612-618; **FOLLOW 619-625** (right fist, board screen-left), proud grin, smug nod 640-660, the friend's bop 619-680; POOF 676-684; the phone pops back 686-694; lean + cup 690-706; psst + cheeky grin 700-709 = frame 0 (THE LOOP) |

## Beat list (frame per key word; story.ts BEAT / WF)
need 0, a 7, **favor 10**, **ask 41**, into 51, their 57, **right 63**, **ear 71**, **scientists 108**, **nightclubs 146**, **asked 165**,
**favor2 204**, said 238, **right2 255**, **ear2 263**, **yes 295**, **left 333**, (pause 346-389), **now 389**, weird 399, part 407,
your 437, **right3 444**, **ear3 452**, **wires 458**, **left2 486**, **side 493**, **brain 506**, (pause 519-545), the5 545, **saying 582**,
**yes2 591**, **follow 619**, **facts 660** (ends 675).

## Key reads (at phone size; check in the named cameras)
- **C1hook (0-28, 698-709):** both beans big + FULLY in frame, faces + the cup + the psst dots + the arrow sign BELOW .37 under a THREE-line
  hook; heads a hand's width apart.
- **C1pair (48-108):** both waist-up, "RIGHT" >= 6 % ON 63, the arrowhead clearly at the friend's right ear, the ear wiggle readable ON 71.
- **C2floor (108-210):** the club + the scientist + both strangers + dancers + the favor bubble ON 204.
- **C2board (232-389):** the scoreboard whole ("LEFT EAR" / "RIGHT EAR" >= 6 %) + the scientist + both strangers' faces + the R / L tags; the
  bar ON 295 + the sad face ON 333; no face under the board.
- **C3wide (389-456):** both rooms + the partition + the bridge + "LEFT" / "RIGHT" plates + THE NEON (cause + effect ON 389) + the RIGHT EAR
  window with the card in it ON 444-452 + both workers' faces.
- **C3left (480-545):** the card at REQ_END + "YES!" >= 6 % ON 506 + the YES worker + the neon + the dotted path behind (ear window side).
- **C4meme (545-676):** both beans waist-up, the friend's "YES!" ON 591, BEAN's face to the lens big for the wiggle, FOLLOW screen-left.

## Contract exports (code against these names; the lead merges)
- **story.ts (lead):** TOTAL, FPS, MIX_SAMPLES, SHOTS, CUTS, LOOK_RAMPS, SUN_FROM, shotAt, inStreet / inClub / inHead / inHook (+ compat
  inProm / inRoof / inPlaza / inPark / inStop), layersAt, HOOK_* consts, CAP_OFF, PAUSE, BEAT, LOOP_N / CYC_P / BEAT_P / BPM, cyc / cycSin /
  beatPh / beatIdx / pair / keys / k1 / wob / spring / grow / popAt / popOut / slamAt / stampAt / settleAt / hash2 / along3 / polyLen3 / lidEnv.
  - **blinkAt(t)** {l, r, any} (BLINKS [32, 96, 566, 650]); **hookAt** {lean, cup, phone, show, battery, plead, grin, psst}; **arrowAt** {lit,
    chase, tip}; **friendAt** {listen, look, skeptic, perk, happy, yes, bubble, charger, give, bop}; **scientistAt** {lean, cup, look, favor,
    nod}; **strangerAt** {bop, aYes, aNod, bMeh}; **earTagAt** {r, l}; **yesAt** {right, left, rHi, lHi, ding, sad, sigh} (THE YES-BARS);
    **neonAt** {yes, pulse, buzz}; **pathAt** {on, card, u, trail, flow, cross, arrive, stamp} (THE SPARKLE PATH); **workerAt** {lLook,
    ready, slam, happy, rLook, shrug}; **memeAt** {on, look, wiggle, smirk, tilt}; **endAt** {lean, cup, psst, phone, battery, charger, reach,
    sign, grin, nod, poof, cheeky}.
  - Anchors: **beanSoles**, **friendSoles**, **clubSoles**(who "sci" | "a" | "b" | "d0".."d5"), **workerSoles**("l" | "r"), **pathPt(u)**.
  - Every BEAN_* / FRIEND_* / KERB_Z / FACADE_* / CLUB_DOOR / CLUB_NEON / ARROW_* / CL_* / DANCE_* / NEON_* / MIRROR_BALL / BOARD_* / SCI_L /
    STR_A / STR_B / CLUB_SC / DANCERS / HD_* / PART_* / CROSS_C / EYE_WIN_* / EAR_WIN_* / *_SIGN_C / YES_NEON_* / *DESK_* / *WORK_L /
    WORKER_SC / REQ_* / PATH_PTS / *_SUN_* constant. The BEAN body consts, **RE_PAL** (BL_PAL / CH_PAL / ST_PAL = aliases, + compat palettes),
    camAt / dofAt / CAMS / KICKS ([295, .0006], [389, .0007], [506, .001], [591, .0006]).
- **glyph.ts (lead):** see above. **common/HookText.tsx (lead).**
- **sets.ts (a):** Sets. **sets_layout.ts (a):** STREETD, CLUBD, HEADD, worldSun, duskAt, rigAt, inWatermarkOf, inWatermark (1/4),
  inWatermarkClub (2), inWatermarkHead (3). **sets_street.ts / sets_club.ts / sets_head.ts (a):** StreetShell, ClubShell, HeadShell.
- **looks.ts (a):** LOOKS (golden, club, headdim, yesneon), LookDef, SunKey ("street" | "club" | "head"). **lightfx.ts (a):** LightFx, fkAt,
  FK {haze, halo, rim, motes, beams, practicals, neon, pools, spots, yes}. **lightfx_place.ts (a):** StreetFx, ClubFx, HeadFx.
- **body.ts (b):** Body, **arrowBodyAt** (the RIGHT sign + pole), **boardBodyAt** {rTop, lTop, ...} (the scoreboard + bars + sad face),
  **neonBodyAt** (the YES neon), **deskTopAt("l" | "r")**; the room plates.
- **props.ts (b):** Props (street + club + head dressing). No overlays planned.
- **cast.ts (c):** castAt, BEAN_SC, beanAt, Who ("bean" | "friend" | "sci" | "a" | "b" | "lw" | "rw"), safeTurn(A, dir, keepIndex),
  headAt(id, t, who), noseAt, eyesAt, mouthAt, handAt(id, t, side, who), **phonePt**, headScr, **signAt** (FOLLOW in 4, screen-left).
  **cast_re_chars.ts (c):** reChars, reCharHead, reHandAt, **earAt(id, t, "friend" | "a" | "b")**, **stampPt**.
- **fx.ts (c):** fxAt (the psst dots, the R / L tags, the favor bubble, the ding, THE SPARKLE PATH dots + the request card + "YES!", the
  crossing burst, the friend's "YES!", the poof, the meme ticks). Its header holds the exhaustive text list: "ASK INTO / THEIR RIGHT / EAR",
  "RIGHT", "R", "L", "LEFT EAR", "RIGHT EAR", "YES", "LEFT", "RIGHT" (plates), "YES!" (stamp + bubble), "FOLLOW", the captions. No other text.

## Looks (looks.ts; first pass in place)
| look | where | light |
|---|---|---|
| golden | 1, 4 | the street at golden hour: low sun 240 / 7 down the side avenue (back-left), warm rims, long shadows, blue shade, warm haze + motes, the arrow sign's warm bulbs; THE SUN DISC in at least one camera; == the hook (THE LOOP) |
| club | 2 | the neon club: magenta / cyan / violet pools, feathered round spots, mirror-ball speckles, glowing floor tiles, the scoreboard's glow; faces lit warm and readable |
| headdim | 3 at 389 | THE HEAD dim + cosy: dusk-blue, a faint warm glow through the two eye windows (262 / 8), the ear window a soft disc |
| yesneon | 3 from 389-397 | THE "YES" NEON on: pink-gold key from the left room spilling over the partition, the dotted path glowing gold, the workers + labels readable |

## Sandboxes + ownership
Each agent works ONLY in its own sandbox copy, `src/sandboxes/re_<name>/videos/rightear/` (with videos/bridge and videos/common; entry
`src/sandboxes/re_<name>/index.tsx`). The merge base is **/home/user/lookmatch/rightear_base**.
- Edit ONLY your owned files. You may ADD files with your own prefixes (`sets_re*` / `lightfx_re*`, `body_re*` / `props_re*` / `ov_*`,
  `cast_re*` / `fx_re*`).
- Do NOT edit story.ts, world.ts, RightEar.tsx, words.ts, genwords.py, glyph.ts or common/HookText.tsx (lead-owned). If you need a state
  value story.ts lacks, derive it locally from W / WF / BEAT and tell the lead.
- Other agents' exports in your sandbox are PLACEHOLDERS with the final names and types. Code against the names; the lead merges.
- Do NOT touch src/videos/rightear (the lead's), src/videos/blink or any other short (copy what you reuse INTO your sandbox), any other
  sandbox (**never src/sandboxes/bl_***), or src/Root.tsx. **Never pkill chrome.**
- **Keep CPU use modest (three builders share the machine): few stills, scale 0.4, one render at a time.** Disk is tight (every bundle
  copies public/, ~1.3 GB): delete your stills + any `remotion-webpack-bundle-*` YOU created (point REMOTION_TMP at your own dir; never
  delete anything else in /home/user/remotion-tmp or /tmp/remotion*).

| agent | sandbox | owned files |
|---|---|---|
| a SETS + LOOKS | re_sets | `sets.ts`, `sets_*.ts` (sets_layout, **sets_street**, **sets_club**, **sets_head** (placeholders), sets_ph, sets_kit, ... + new sets_re*), `looks.ts`, `lightfx.ts`, `lightfx_*.ts` (lightfx_kit, **lightfx_place** (placeholder) + new lightfx_re*) |
| b INTERIOR / PROPS + overlays | re_interior | `body.ts`, `body_*.ts`, `props.ts`, `props_*.ts` (+ new body_re* / props_re*), `ov_*.tsx` (none yet) |
| c CAST + FX | re_cast | `cast.ts`, `cast_*.ts` (cast_rl_limb, cast_rl_bean, cast_tn_hand, cast_tn_kit, ..., **cast_re_chars** (placeholder) + new cast_re*), `fx.ts`, `fx_*.ts` (+ new fx_re*) |
| lead | (src/videos/rightear) | `story.ts`, `world.ts`, `RightEar.tsx`, `words.ts` (+ genwords.py), `glyph.ts`, `../common/HookText.tsx`; the cam pass |

### a. SETS + LOOKS (sandbox re_sets)
The sets_street / sets_club / sets_head / sets_layout / lightfx / lightfx_place headers are the spec.
- **THE STREET:** a warm cartoon city street at golden hour: the club facade (painted brick, a canopy over the door, a wordless neon
  music-note sign, posters with NO text), the pavement + kerb, a corner screen-left opening onto a side avenue that runs to a skyline under the
  low sun (THE SUN DISC framable there), trees, lamp posts, a few parked scooters (no brands). Only soft sky / facade under the hook band in
  C1hook. The arrow sign's spot stays clear (body's).
- **THE CLUB:** a cheerful all-ages neon dance club: light-up floor tiles, a back wall for the scoreboard (body's), a DJ booth (empty, no
  decks with knobs at hip height facing anyone), wordless neon shapes, a mirror ball, a balcony rail. Closed room.
- **THE HEAD:** two cosy brain-half rooms (never anatomical): soft pink-lavender rounded walls with a gentle fold pattern, warm wood floor, the
  low partition with the little arched glowing bridge on top, the round RIGHT EAR window (a porthole) in the right side wall, two small eye
  windows high in the back wall with the golden sky, shelves + filing drawers.
- **Lightfx:** the street sun halo + haze + motes + rims; the club's pools / spots / speckles / neon glows; the head's eye-window glows + THE
  TURN's neon flood. Never a veil over a face or a label. Tune the 4 looks to RULE 3. Check the watermark corner in every camera, glides too.

### b. INTERIOR / PROPS (sandbox re_interior)
The body.ts / props.ts headers are the spec.
- **THE RIGHT ARROW SIGN** (arrowBodyAt, arrowAt): a marquee board with chasing bulbs + "RIGHT" (>= 6 %, settled ON 63), its arrowhead pointing
  down at the friend's right ear, ON A POLE.
- **THE SCOREBOARD** (boardBodyAt, yesAt): two columns "LEFT EAR" | "RIGHT EAR" with glowing bars (RIGHT shoots up 284-292, settled 0.9 ON
  295; LEFT 0.24 ON 333) + the sad cartoon face on the left bar top (drawSadFace).
- **THE HEAD:** the "YES" NEON (neonBodyAt, neonAt: flicks on 389-397), the "LEFT" / "RIGHT" room plates, the two TALL desks (deskTopAt) with
  in / out trays, the YES worker's ink pad.
- **Props:** street + club + head dressing. No text except fx.ts's list.

### c. CAST + FX (sandbox re_cast)
The cast.ts / cast_re_chars.ts / fx.ts headers are the spec.
- **BEAN** (teal bomber, white tee, navy jeans, white sneakers) WITH CARTOON LIDS (blinkAt): the whisper (cup + lean), the phone + battery
  glyph, the pleading face, the cheeky grin, THE MEME (eyebrow wiggle), the charger hand-off, FOLLOW (right fist, board screen-left), the POOF,
  back to frame 0 = THE LOOP. **The placeholder is a rough standing card: rebuild.**
- **THE FRIEND** (curly black hair, both cartoon ears visible, coral sweatshirt): listening, the raised brow, the ear wiggle (perk), the
  instant "YES!" beam, the charger out at chest height, the bop.
- **THE SCIENTIST** (lab coat, glasses, mint bow tie, clipboard) leaning to each ear with the cup; **STRANGERS A / B** (soda cups at chest
  height; A's beaming nod, B's "meh"); **DANCERS** (bopping on beatPh, arms bent at shoulder / chest height); **THE YES WORKER** (red
  cardigan, the stamp at chest height, look up, slam ON 506, happy dance); **THE RIGHT WORKER** (grey cardigan, glasses, the shrug).
- **FX:** see fx.ts. Never over eyes, never in the hook band 0-80 above .37, never in the watermark corner, never cut by a frame edge.

### Cam pass (lead, second wave)
Every key word on a still camera, framed against the merged sets + cast. Known weak points:
- **C1hook:** two beans side by side FULLY in frame in a 9:16 frame AND faces + the arrow board below .37 under a THREE-line hook.
- **THE SUN DISC:** the street sun sits down the side avenue (bearing 240): frame it in C4meme or C1pair, clear of faces, the arrow sign,
  labels and the watermark corner.
- **C2board:** the scoreboard labels >= 6 % AND three faces in one frame (board top, people bottom).
- **C3wide -> C3left:** the ear window on the right side wall must read (camera slightly right of centre if needed); the card travels with
  the glide 456-480; "YES!" >= 6 % ON 506.
- **The loop glide 676-698** and CAP_Y per range.

## AUDIO (sound agent; audio = /home/user/rightear-short/audio/mix.wav, muxed by out/runrightear.sh with -shortest)

**Pipeline:**
- **Copy the synth pipeline from /home/user/blink-short/audio** (build.py, dsp.py, instruments.py, sfx_gen.py; NOT its wavs, build.log or
  __pycache__) into **/home/user/rightear-short/audio/**.
- Own synthesis only: no samples, no downloads, no voice cloning, **no real recordings, no human voice for any reaction or the "psst" (synth
  noise / tones only), no OS / app notification sound, no recognisable melody of any real song, jingle, ad or film score, no famous club
  track, no game-show sample**. ORIGINAL score + synthesized SFX only.
- Retarget build.py:
  - **FPS 30, TOTAL 709, DUR 23.6333 s, N = 1134400 samples, 48 kHz stereo**
  - `assert TOTAL * SR // FPS == N == 1134400` and `abs(DUR - 709/30) < 1e-6`
  - **CUTS = [0, 108, 389, 545, 709]**; cues keyed off this brief, story.ts BEAT / BLINKS / hookAt / arrowAt / friendAt / scientistAt /
    strangerAt / earTagAt / yesAt / neonAt / pathAt / workerAt / memeAt / endAt, and the beat grid below. Frame f = sample `f * 1600`.
- Voice = ../voice/voice.wav (22.63 s, mono, centred). Use voice.wav / words.json, **NOT the *_raw files**. The 0.8 s pause is already in it
  ("left." ends 346, "Now" 389).

**Output and checks:**
- Write **mix.wav: exactly 1134400 samples, integrated -15 LUFS, true peak <= -1 dBTP**, plus stems stem_voice, stem_music, stem_sfx,
  stem_amb and stem_hit.
- Verify with ffmpeg ebur128 (integrated + true peak) and with wave (frames == 1134400).

**THE SCORE: a cheeky, warm, PLAYFUL original cue** at **81.24 BPM** (story BPM; BEAT_P 22.15625 frames; **exactly 32 beats per 709-frame
loop: beat b at b x 35450 samples**, so the loop is sample-exact; frame 0 = a downbeat). Instruments: plucky synth bass, muted funk guitar
stabs, a soft Rhodes-ish keys, finger snaps, a light kit, a warm pad; an ORIGINAL sly, sing-song "psst, guess what" melody.
- **Shot 1 (0-108):** the cheeky theme on the street (sparse: snaps + keys + bass), the club's groove faintly MUFFLED through the facade
  (low-passed ~400 Hz, -18 dB).
- **Shot 2 (108-389):** INSIDE THE CLUB: an ORIGINAL bouncy club groove (four-on-the-floor at DOUBLE time = 162.5 BPM on the same grid, a
  bright synth riff, claps), **LOUD in feel but DUCKED under every word (-9..-12 dB under the voice)**; the theme's motif woven in; THE PAUSE
  346-389: the groove keeps going, a little sadder chord under the sad face, a filtered riser into 389.
- **Shot 3 (389-545):** THE TURN: the club cuts out; a soft, curious "inside the head" variation (keys + pad + glassy plucks, a gentle pulse);
  the sparkle path gets a rising twinkle line 446-493; **506 a bright resolving chord** with the stamp; the happy dance 512-545 bouncy.
- **Shot 4 (545-709):** the cheeky theme back, brighter + fuller; 676-709 builds back into frame 0's downbeat (THE LOOP).

**THE FRAME-0 HIT (channel standard):** a punchy hit ON frame 0 under the hook text, on stem_hit: peak in the first 40 ms: a tight low thump +
a bright sly "psst" sparkle (a quick airy filtered-noise swish + a tiny glassy pluck chord). It is ALSO the loop landing: 690-708 builds into it.

**THE "PSST" (the signature, on stem_sfx):** a synthesized airy **"psst"**: filtered noise (band ~3-7 kHz), a short "p" transient + a 150-250
ms "sst" hiss with a slight downward sweep, panned toward the listener's ear side, + 3-5 tiny glassy twinkles for the sparkle dots. NOT a
voice. ON 0, 63-71, 552-560, 700-709.

**THE AMBIENCE (stem_amb):** THE STREET (1, 4): golden-hour city ambience: a soft distant traffic wash, a light breeze, far tone-based bird
chirps (never a sample), the club's muffled thump through the wall (loop-safe on the beat grid at 0 / 709). THE CLUB (2): crowd-like warm
noise bed (filtered, no voices), the room's low-end. THE HEAD (3): a warm small-room tone + the neon's gentle hum from 389.

**Voice on top:** duck music + sfx under every word (-6..-9 dB; the club groove -9..-12 dB). Short punchy sfx. No reverb on the narration.
Never mask a key word:
- need a favor, ask into their right ear, scientists went into loud nightclubs and asked strangers for a small favor
- said into the right ear, people said yes more often than into the left
- now the weird part, your right ear wires mostly to the left side of your brain, the side scientists link to saying yes, follow

**Cuts and the loop:** gate everything at the hard cuts with a 3-4 ms gate (the score may continue across 108 / 389 / 545 with a timbre
switch, on the beat grid). **THE LOOP:** the last 0.3 s flows into frame 0's sound; no hard tail, no fade to silence.

| frame | cue |
|---|---|
| **0-30** | **THE HIT on frame 0** (+ the psst) + the street ambience + the muffled club groove + the cheeky theme; **"favor?" 10: the dead-phone "bwoop" (a tiny descending low-battery synth blip, two notes, NOT an OS sound) + a pleading "aww" pad swell (synth, NOT a voice)** |
| 30-62 | the glide 28-48 (soft whoosh); **the arrow re-lights 54-62 (a rising neon "bzzt-ting": a soft electrical buzz + a bright ping ON 62)** |
| **63-107** | **"right ear" 63-71: THE PSST (63-70) + twinkles**; **71: the ear-wiggle "boing-oing" (a tiny springy synth wobble) + the arrow "boop" (a soft pluck)**; the friend's smile (a warm two-note chime 76); 96-107 a short riser into the cut |
| **108-203** | HARD CUT: **INSIDE THE CLUB: the groove at full feel (ducked under the words)**; "nightclubs" 146 (a crowd-like whoosh swell, synth noise); **"asked" 165: CLIPBOARD TICKS (two crisp pen ticks 166, 168: short filtered clicks) + a tiny psst (165-172, softer)**; the "R" tag pop (a light "plip" 172) |
| **204-283** | **"favor" 204: the bubble pop (a round "bloop") + a tiny "?" pluck**; the bubble away 214-222 (soft "fff"); the glide 210-232 (whoosh); **"right ear" 255: the "R" pop again (plip) + a clipboard tick 258**; the psst 240-250 (soft) |
| **284-332** | **"yes" 295: THE SCOREBOARD RISE (a fast rising synth sweep 284-292, a game-show-like but ORIGINAL arpeggio) + a bright "DING!" ON 295 (bell-like FM tone) + a sparkle**; A's happy nods (two soft woodblock taps 290, 302); the scientist's impressed "ooh" (a rising synth glide, NOT a voice, 298) |
| **312-345** | the lean to B (soft psst 312-322, "L" plip 323); **"left" 333: a SAD TROMBONE (a synthesized brass-ish "wah-wah-wah-waaah", 4 descending notes 326-346, ORIGINAL timing, a little vibrato on the last)** + B's "meh" (a low two-note "mm-mm" pluck, NOT a voice) |
| 346-388 | THE PAUSE: the groove continues (a little melancholy chord), the sad face's sigh (a soft descending breathy synth 356-380), a filtered riser into 389 |
| **389-443** | HARD CUT: **"Now" 389: THE NEON BUZZ-ON (a crackly electrical "bzzt" + a hum swelling up 389-397, ONE dip at 392 matching the flicker, then a steady warm hum)**; the head room tone; the worker's "oh!" (a tiny rising pluck 392) |
| **444-505** | **"right ear" 444-452: the card squeezes in (a soft rubbery "squeeek-pop" synth 440-446)**; **"wires" 458 -> 493: SPARKLE-PATH TWINKLES (a travelling line of glassy celesta-like pings following the card, panned right -> left 452-493; a brighter shimmer at THE CROSSING ~475)**; the right worker's shrug (a two-note "hm-hm" pluck 482); the landing 493 (a soft "tup") ; the stamp lift 494-500 (a tiny riser) |
| **506-544** | **"brain" 506: THE "YES!" STAMP THUNK (a firm rubber "THUNK" with a low body + a bright ink "pap", settled 506) + the neon pulse swell + a bright resolving chord**; the happy dance (a bouncy pizzicato-ish figure 512-545); a riser into 545 |
| **545-590** | HARD CUT: the street (ambience + muffled club); **the psst 552-560 + twinkles + the arrow boop 552**; the ear wiggle 572-580 (boing); **"saying" 582: the friend's instant beam (a bright upward "bling") + the charger pop (a light "plip" 584)** |
| **591-618** | **"yes" 591: the "YES!" bubble pop (a punchy "bloop!" + a sparkle)**; **THE MEME: THE SMUG "BA-DUM-TSS" STING (a synthesized snare-snare-cymbal rimshot, ORIGINAL: two quick tom/snare hits 596, 600 + a short splash-like noise burst 604) with the eyebrow wiggle (two tiny "boing" pings on the brow peaks 598, 606)**; the hand-off 602 (a soft "tup"); the battery charging 600-612 (a rising "bloop-bloop-bloop" + a happy full "ding" 612); phone + charger away 612-618 (soft "fwip") |
| **619-675** | **"follow" 619: a bright proud sting + the sign "bloop"**; the smug nod 640-660 (two soft woodblock taps); blink 650 (silent); the friend's bop (snaps on the beat) |
| **676-708** | **the POOF (676-684: two soft "pff" puffs)**; the glide back 676-698 (soft whoosh); the phone pops back (plip 690); **the psst starts 700 + BUILD INTO frame 0's HIT (690-708: a short riser + a keys run) = THE LOOP** |

## Rules (zero glitches)
- **No pops:** nothing pops within a visible frame; scale or fade things in. Steps happen ONLY at the hard cuts (108, 389, 545).
- **No black frames:** THE HEAD at 389 is dim, never black; the club is never dark.
- **THE PAUSE (346-389):** THE CLUB keeps moving (the dancers bop, the mirror ball turns, the sad face sighs, the scientist nods); HARD CUT ON 389.
- **THE LOOP 708 -> 0:** every module draws as a function of the global frame (hookAt / endAt / blinkAt / arrowAt / friendAt). Frame 708 + 1
  == frame 0. Periodic motion uses cyc() / beatPh() (LOOP_N 8 cycles of CYC_P 88.625 frames; 32 beats of BEAT_P 22.15625).
- **Camera clearance:** the camera is never inside geometry; only character cards may be within 0.6 m.
- **Hands meet their things exactly** (shared touch points): cast and body / props ALL read story / body. Never offset one locally.
- **Characters fully in frame on the key words** (see Key reads). Faces and labels stay below the hook text 0-80.
- **No sun-shadow seams on faces.** No hard lightfx edge. No haze over a character, a label or a sign. No dark disc round a head.
- **Poses ease:** no 2-frame pose snaps; finger poses blend per joint; holds end on a readable, funny face.
- **Determinism and hygiene:** no z-fighting; transparent effects on NOINK; pure functions of (id, t); seeded randomness only;
  frustumCulled = false on big or animated meshes; textures <= 2048; canvases redraw only when their content changes (cache plate / sign /
  glyph textures per text + step). tsconfig lib is es2015: no padStart, no roundRect.
- **Typecheck** (never the full-project tsc: it can OOM):
  `cd /home/user/remotion-demo && timeout 900 npx tsc --noEmit -p tsconfig.re.json 2>&1 | grep "sandboxes/re_<name>" | grep -v TS6133`
- **Stills** (shared CPU: nice -n 15, <= 6 frames per call, ONE render at a time, scale 0.4; never pkill chrome):
  `cd /home/user/remotion-demo && mkdir -p /home/user/remotion-tmp/re_<name> && REMOTION_TMP=/home/user/remotion-tmp/re_<name> BRIDGE_ENTRY=src/sandboxes/re_<name>/index.tsx COMP=RightEarShort PROPS='{"noCaptions":true}' nice -n 15 node scripts/bridge-stills.mjs out/rightear/<name>/x_ <frames> 0.4`
  - Keep the hook text ON when you check 0-80 (`noHook` only to inspect what is under it).
  - The first-pass cameras are rough. Use the `dbg` input prop (`PROPS='{"dbg":{"500":[px,py,pz,lx,ly,lz,fov]}}'`, local to the shot's
    place). Turn it OFF before reporting.
  - Delete scratch stills you no longer need and the bundle dirs inside YOUR /home/user/remotion-tmp/re_<name> (the disk is tight). Never
    delete anything else in /home/user/remotion-tmp or /tmp/remotion*.
- **Check frames:**
  - hook + street: 0, 1, 4, 8, 10, 14, 20, 28, 38, 48, 52, 58, 63, 66, 71, 76, 80, 90, 107
  - club: 108, 130, 146, 165, 172, 176, 190, 204, 214, 222, 232, 245, 255, 263, 284, 288, 292, 295, 302, 312, 322, 323, 333, 340, 346, 360, 380, 388
  - head: 389, 390, 392, 394, 397, 410, 440, 444, 446, 452, 458, 466, 475, 480, 486, 493, 498, 503, 506, 510, 520, 535, 544
  - peak + follow + loop: 545, 552, 560, 572, 582, 586, 591, 596, 600, 602, 604, 610, 612, 618, 619, 623, 625, 640, 650, 660, 676, 680, 684, 690,
    694, 698, 702, 706, 708 (vs 0)
- **Budget:** about 90 minutes. Then typecheck and reply with a report of <= 200 words: what you built, your still paths, and the exact
  positions or contracts you changed or added.
