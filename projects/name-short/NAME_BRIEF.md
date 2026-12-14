# "Name Gone" (YOU FORGOT THEIR NAME: the NEXT-IN-LINE EFFECT: you never heard it, you were rehearsing your own; THE FIX: say it back): build brief (shared by all agents)

Comp **NameShort** (src/videos/name, Name.tsx), 1440x2560 render (comp 1080x1920, `--scale 1.3333`), 30 fps, **TOTAL 695 frames =
23.1667 s**, mix **exactly 1112000 samples @ 48 kHz**. Voice /home/user/name-short/voice/{voice.wav, words.json} (22.16 s, 64 words, the
0.8 s pause already in it before "Now"; IGNORE the *_raw files). Output /home/user/name-short/name_gone_2k.mp4 via **out/runname.sh**
(chunks out/chunks_name, seams on the cuts 0 / 173 / 469 / 572 / 695; the 541 cut is inside chunk 469-571).

The standard is /home/user/templates/director_standard.txt, including its CHANNEL UPDATE. Its **OVERRIDE wins: the watermark, the captions
and the "Follow for more weird body facts" ending STAY.** The story.ts header is part of this brief (it says everything below in more detail).
Mirrors "Phantom Buzz" (BUZZ_BRIEF.md / BUZZ_QA.md): the same kit, pipeline, sandboxes and rules.

## THE CHANNEL UPDATE (sixth use, after "Home Smell", "Foot Six", "Face Glow", "Earworm", "Phantom Buzz")
1. **HOOK TEXT (lead-owned, DONE, wired in Name.tsx exactly like buzz): "YOU FORGOT / THEIR NAME"** ("NAME" yellow), TWO lines,
   `HOOK_SIZE 140`, `HOOK_WORD_GAP 0.2` em. **Fully visible ON FRAME 0** (punch-in, never a fade-in), "NAME" punches on "names" 16
   (HOOK_PULSE), gone by **HOOK_OUT 75**. Top HOOK_TOP .125, bottom ~**HOOK_BOTTOM .27**.
   **Everyone: nothing important under it 0-75**: both heads, BEAN's "?" and the "SAM" bubble below **HOOK_CLEAR_Y .29** in C1hook. No face,
   sun disc, string-light bulb row or sign behind the letters. Never over BEAN's face. Captions are off 0-60 (CAP_OFF).
2. **LENGTH 23.2 s**, 5 shots, 4 hard cuts (173, 469, 541, 572), a gag on every key word. The pause (348-391) is the only breath.
3. The thumbnail is the TikTok cover (not part of this build).

## CHANNEL SAFETY (the HIGHEST priority, above everything else; all earlier QA lessons, buzz's included, are binding)
- **No obscene hand pose in ANY frame, blends and flips included. Never a lone upright middle finger.** Every arm turn through edge-on uses
  cast.ts **safeTurn** + shortest-path wrist blends. Blend finger poses PER JOINT, all four fingers together.
- **THE ONE POINT** (BEAN's "SAM!" 526-546, sayAt.point): a CLEAR 3/4 INDEX point (index straight, the other three CURLED, the THUMB
  VISIBLE), his RIGHT arm short + bent, aimed at Sam's CHEST height, never at a face, never upright. `safeTurn(A, dir, true)` keeps the index.
- **THE HANDSHAKE** (frame 0, 136-142, 574-604, 668-695): RIGHT hand in RIGHT hand AT CHEST HEIGHT (story SHAKE_C, cast claspAt), both arms
  SHORT + BENT (elbows down at the sides), clearly a handshake (palms together, thumbs on top). Never lower than the chest.
- **Nothing lewd or phallic.**
  - Short, bent arms with SLEEVES (short-sleeved shirts: the sleeve covers the upper arm). **No long tan arm curves, no stretched
    forearms:** clamp every IK reach (forearm >= 0.7 x upper arm). Out of reach -> TELL THE LEAD.
  - **Nothing gripped or held at belly / hip height. No hands at anyone's crotch, lap or hip-front.** Resting hands hang OUT at the sides.
    The worker's cue card + ticket are at CHEST height.
  - **No tube-, worm-, tadpole-like fx.** Bubbles are ROUND / rounded-rect with a tiny triangle tail (glyph.ts **drawNameBubble**); speed
    ticks are short + blunt, never trails. The grill smoke is ROUND puffs, never a column. The ear hall is a corridor with a door, never a tube.
  - **No tongue anywhere** (mouthing "bean... bean..." is small round / flat mouth shapes; "SAM!" is an open round shout).
- **NEVER stage a character directly behind another** (no one's hands overlapping another's hips, no heads stacking). Keep clear spacing:
  BEAN and Sam side by side (0.8 m apart, SAM_L), the guests far back + to the sides (GUEST_L), the worker alone in his room.
- **Arms never cross faces.** The FOLLOW sign is in BEAN's LEFT hand beside his head screen-right; the point is below Sam's face.
- **Faces are never cropped** (C1why, C3meme, every glide; Sam in C3meme is either whole or fully out of frame).
- Generic people only. No logos, brands, real people or real app / platform UI. Spelling exactly as in fx.ts's text list.

## THE FACT (everyone must understand it)
1. **The next-in-line effect** (Brenner 1973; Bond, Pitre & Van Leeuwen 1991): people remember much less of what was said just BEFORE their
   own turn to speak, because attention goes to preparing their own words. Being introduced = waiting to say your own name.
2. **THE TWIST:** the name was never ENCODED: you didn't forget it, you never heard it (Bond et al. 1991).
3. **THE FIX:** say it back right away (retrieval practice improves name recall: Morris et al. 2005).

How we show it:
- **THE NAME BUBBLE (story nameBubbleAt, THE STAR PROP):** every name Sam says is a round speech bubble. "SAM" (16) sails right past BEAN's
  ear; "HI, I'M SAM!" (130-147) drifts INTO his ear (152-173) -> inside his head it bonks the CLOSED EAR DOOR (197) and drops out of the mail
  slot into the "UNREAD" tray, SEALED with tape. It lies there, dusty (300-469). On "Say it back" BEAN shouts "SAM!" (532): the door bursts
  open, the bubble unseals, it is FILED in the cabinet: "SAVED ✓" (556).
- **THE REHEARSAL ROOM (shot 2):** his head is a cosy backstage dressing room. THE WORKER (a tiny BEAN-alike in a mustard jumpsuit, FLUFFY
  PINK EARMUFFS ON = not listening) rehearses "I'M BEAN! / I'M BEAN!" on a cue card at the bulb MIRROR (245-250), then waits at a DELI
  TICKET LINE: "NOW SERVING" flips to "YOU" (314-326) = next in line.
- **THE TURN (391):** the work lamp clicks OFF, a theatre SPOTLIGHT bangs ON onto the dusty UNREAD tray: the sealed SAM bubble.
- **THE PEAK (shot 3):** THE MEME "THE BUFFERING STARE": loading spinners in his eyes while Sam waits.

## THE 4 RULES (the channel's, binding)
1. **SCRIPT:** strange fact first ("You forget names the second you hear them."), ONE explanation (rehearsing your own name; "next in line"),
   ONE twist ("You didn't forget their name. You never heard it."), the fix ("Say it back."), the payoff ("Nice to meet you, Sam."), follow.
2. **CAMERA:** 4 hard cuts (173, 469, 541, 572) + the loop glide. Travel, LAND, then the key word on a STILL camera:
   - **names 16, why 75, Sam 147, listening 197, own name 245-250, next in line 314-326, Now 391, their name 445-450, never heard it
     474-486, Say it back 532-541, SAVED 556, Sam 590, Follow 607.**
   - Glides >= 18 frames, eased, never a whip, never through a wall, door, prop or character.
3. **LIGHT:** low sun, long shadows, blue shade, haze.
   - **Party "golden":** the LOW sun over the back fence (YARD_SUN_BEARING 268 / EL 5), **the SUN DISC IN FRAME between BEAN's and Sam's
     heads in C1hook** (below the hook band, never in the watermark corner) and again in C5meet: warm backlight + rims, long shadows toward
     the lens, blue shade, haze + motes, faint warm string lights.
   - **Head "rehearse":** the mirror's round bulbs + the hanging WORK LAMP + the low sun through the two round EYE WINDOWS (HEAD_SUN 270 / 8).
   - **THE TURN 391 (rehearse -> spot 391-399) with a VISIBLE cause:** the work lamp clicks off (391), the SPOTLIGHT head on its ceiling
     rail bangs on (392-394): cool blue dark + ONE warm feathered pool on the UNREAD tray. Cause + effect in ONE frame (C2mail).
   - **"saved" (541-572):** the work lamp back on, warm + triumphant, the spot on the filing cabinet. All party shots freeze the sun of shot 1
     (SUN_FROM).
4. **FACES:** one feeling per line. **THE MEME only at 469-499: "THE BUFFERING STARE"** (memeAt): both eyes become blank white discs with a
   LOADING SPINNER each (a ring of 8 dots, one bright dot chasing round: glyph drawSpinner), the polite smile frozen half-open, ONE hair
   sproings up like a little antenna ON "heard" 480 (short, bent), dial-up audio; ON 500 the spinners PING to a tiny check, a blink, eyes
   back. NOT a wink, NOT a side-eye, NOT cross-eyed, NOT a spinner OVER the head (swallow used that).

## Lessons (binding)
- **SAFETY first.** Check every hand pose AND every in-between at 0.4: the clasp + pump (0-64, 136-173, 574-604, 664-695), Sam's wave
  (126-146), the worker's cue card (219-300), ticket + jitter (300-364), cheer (558-572), BEAN's point (526-546), FOLLOW (607-660).
- **No 1-frame pops / flips.** Pop-ins scale from 0 (bubbles, "?", FOLLOW, "YOU", the stamp). The POOF (652-660) shrinks the WHOLE sign +
  pole uniformly.
- **Hands sit ON their contact points:** `claspAt` (= SHAKE_C, both characters' right hands), the cue card, the ticket (`ticketAt`), the
  FOLLOW pole. The gripping hand draws IN FRONT of what it grips. Never offset locally.
- **Gags must READ at phone size, strong contrast:** every label >= 6 % of the frame height ON its key word: "SAM" 16 (C1hook), "HI, I'M
  SAM!" 147 (C1sam), "I'M BEAN!" 245 (C2mirror), "YOU" 326 (C2deli), "UNREAD" 445 (C2mail), "SAM!" 532 (C3say), "SAVED ✓" 556 (C4saved).
- **Frame 0 is a scroll-stopper.** BEAN BIG, centred, WHOLE, below the hook text, FROZEN MID-HANDSHAKE with smiling Sam (screen-left,
  whole): a stiff panicked smile, eyes wide + glassy, brows up, a sweat bead, the yellow "?" over his crown. Motion from frame 1 (the pump).
- **Labels and signs appear only after the camera LANDS**, never over a face, never cut by a frame edge (no partial words). Signs have
  poles ("NOW SERVING" on its pole; FOLLOW).
- **The watermark corner stays CLEAR on EVERY frame:** top-left x < 560, y 170-320 at 1440x2560 (`inWatermark` for party shots 1/3/5,
  `inWatermarkHead` for 2/4). No sun, bulb, bubble or bright window there.
- **Lighting rules:** no hard light-shaft lines (eye-window beams, spot pool and lamp cones are FEATHERED); no floating box sets (the garden
  is closed: fence, house wall, hedges, trees; the room is closed); every set has a VISIBLE light source (the sun disc in frame at least once).
- **No dark disc / halo round heads. No haze veil over a face, a label or the sign.**
- **Long holds need secondary life:** the pump, breathing, string-light sway, smoke puffs, the worker's bounce, motes in the spot.
- **THE LOOP is seamless (694 -> 0).** 695 = 8 x 86.875 (CYC_P; BEAT_P 21.72 = 82.9 BPM): periodic motion uses `cyc(f)` / `cycSin(f)` /
  `beatPh(f)` or is still at 0 and 695. `pair()` is never used in frame 0.

## Read first
- **Words:** voice/words.json -> **words.ts** (generated by src/videos/name/genwords.py). W / WE (s), WF / WEF (frames). Repeats suffixed
  (`you2..5`, `your2`, `the2..4`, `forget2`, `name2`, `it2/3`, `sam2`, `weird2`); contractions without apostrophes (`heres`, `im`, `isnt`,
  `its`, `didnt`). "facts." ends at frame 660.
- **Timeline + contracts: src/videos/name/story.ts.** Key everything off it. NEVER hard-code seconds. Header (CHANNEL UPDATE, RULES,
  SAFETY, the meme, the cast, places), BEAT, SHOTS, CUTS, LOOK_RAMPS, SUN_FROM, the state functions, the contract points, NM_PAL
  (BZ_PAL = NM_PAL + compat palettes), CAMS / KICKS / dofAt.
- **world.ts / Name.tsx (lead):** the pipeline. Props `noHook` / `noCaptions` / `noWatermark` switch overlays off for stills.
- **glyph.ts (lead):** `drawNameBubble(g, text, cx, cy, w, {tail, typed, seal, squash, dust, alpha})` (EVERY name bubble),
  `drawAsk(g, cx, cy, h, k)` (the "?"), `drawSpinner(g, cx, cy, r, angle, ping)` (the meme eyes).
- **Placeholders:** every owned module is a LEAD PLACEHOLDER with a detailed BUILD header (the headers are part of this brief). BEAN is still
  the buzz card: cast repaints his wardrobe. The first-pass cameras are rough: frame against the CONTRACT points.

## Places (separate world offsets)
| place | offset | shots | what |
|---|---|---|---|
| YARD (the garden party) | (0,0,0) | 1, 3, 5 | a backyard at golden hour, BEAN at BEAN_L (0,0,0) facing +z, **SAM** at SAM_L (-.8,0,.02) SAM_SC 1.06 (screen-left), the clasp SHAKE_C (-.4,.97,.2); back fence FENCE_Z -8, house wall HOUSE_X -4.6 (screen-left); **STRING LIGHTS** on 4 poles STRING_POSTS (back of the garden, h 2.6; sets_yard YARD_WIRES); **GRILL** GRILL_C (1.7,0,-3.4) r .3 h .95; **PICNIC TABLE** PICNIC_C (-2.5,0,-3.6); 2 **GUESTS** GUEST_L (2.5,0,-4.6), (-2.9,0,-5.2); sun 268 / 5 over the back fence, between the two heads in C1hook |
| HEAD (the rehearsal room) | (1000,0,0) | 2, 4 | x -2.4..2.4, z -2..4.6, ceiling 3.4; **EYE WINDOWS** EYE_WIN_C (+-1.5,2.55,-2) d .75; **MIRROR** MIRROR_C (1.15,1.3,-1.94) .95 x 1.25 (round bulbs), worker spot WK_MIRROR_L; **DELI LINE** SERVE_POLE_L (-.75,0,-1.6), "NOW SERVING" SERVE_C (-.75,2.0,-1.6) 1.05 x .6, TICKET_C (-1.45,1.05,-1.55), WK_DELI_L; **EAR DOOR** in the right wall EAR_DOOR_C (2.4,.75,-.6) d 1.4, porthole EAR_WIN_C r .2, the EAR HALL behind it; **MAIL SLOT** MAIL_SLOT_C (2.38,1.0,.25) + **UNREAD TRAY** TRAY_C (2.16,.74,.25) .55 x .28, WK_TRAY_L; **FILING CABINET** CABINET_L (2.05,0,1.15), DRAWER_C; **WORK LAMP** WORK_LAMP_C (1.2,2.4,.2); **SPOTLIGHT** SPOT_C (2.28,2.5,-1.25); WORKER_SC .72; sun 270 / 8 |

## Shot table
| id | frames | place / look | camera (first pass) | content |
|---|---|---|---|---|
| 1 | 0-173 | yard / golden | **C1hook STILL 0-50** -> glide -> **C1why STILL 70-100** -> glide -> **C1sam STILL 124-173** | THE HOOK: frame 0 mid-handshake, the panicked smile + "?"; Sam's "SAM" bubble pops ON "names" 16 and sails past BEAN's ear (16-46); release 56-64; **"why" 75**: the smile cracks, darting eyes, sweat, gulp; **"Hi, I'm Sam" 130-147**: Sam waves + re-offers, "HI, I'M SAM!" types on word by word (>= 6 % ON 147); BEAN nods, eyes up-left, mouthing "bean... bean..." (150-173); the bubble drifts INTO his ear 152-173 -> HARD CUT |
| 2 | 173-469 | head / rehearse -> **spot 391-399** | **C2door STILL 173-214** -> **C2mirror STILL 234-282** -> **C2deli STILL 302-364** -> (the pause) -> **C2mail STILL 386-469** | **"listening" 197**: the bubble BONKS the closed ear door's porthole (the worker oblivious in earmuffs), plops out of the mail slot into the UNREAD tray SEALED (205-214); **"own name" 245-250**: the worker at the mirror, cue card "I'M BEAN! / I'M BEAN!" punched to the lens; trots to the deli line 284-300; **"next in line" 314-326**: DING, "NOW SERVING" flips, lands on "YOU" 326, gulp; **"Now" 391: THE TURN**: work lamp OFF, SPOTLIGHT ON the dusty tray; **"their name" 445-450**: "UNREAD" readable, dust puff 450 |
| 3 | 469-541 | yard / golden | **C3meme STILL 469-500** -> glide -> **C3say STILL 520-541** | HARD CUT close on BEAN: **THE MEME "THE BUFFERING STARE" 469-499** (spinner eyes, antenna hair sproing ON "heard" 480), ping + blink 500, bright idea "The fix?" 506; **"Say it back" 532-541**: BEAN POINTS at Sam (3/4 index, short bent arm) + the "SAM!" bubble ON 532 -> HARD CUT |
| 4 | 541-572 | head / saved | **C4saved STILL 541-572** | the ear door BURSTS open (gust), earmuffs pop off; the sealed bubble leaps (543-548), the tape pops ("SAM"), it dives into the drawer (550-555), **"SAVED ✓" stamp ON 556** (KICK), the worker cheers (palms up, out at his sides) |
| 5 | 572-695 | yard / golden | **C5meet STILL 572-652** -> glide 652-678 -> **C1hook STILL 678-695** | **"Nice to meet you, Sam" 572-590**: the warm handshake, both beaming, sparkle on the clasp ON 590; **FOLLOW 607-615** (LEFT hand, high, screen-right), grin, **wink 646**, **POOF 652-660**; THE LOOP: Sam re-offers (664-672), clasp (668-680), the panicked smile (682-692), "?" (686-693) = frame 0 |

## Beat list (frame per key word; story.ts BEAT / WF)
you 0, forget 7, **names 16**, hear 41, heres 67, **why 75**, someone 108, hi 130, im 141, **sam 147**, and 173, **listening 197**, its 219,
**own 245, name 250**, scientists 282, **next 314, line 326**, effect 333, (pause 348-391), **now 391**, weird 399, you3 427, **name2 450**,
you4 469, **never 474, heard 480, it 486**, fix 506, **say 532, back 541**, (saved 556), nice 572, **sam2 590**, **follow 607**, facts 646.

## Key reads (at phone size; check in the named cameras)
- **C1hook (0-50, 678-695):** BEAN big + whole below a TWO-line hook, Sam whole beside him, the clasp at chest height, the sun disc between
  the heads (below .29), the "?" + "SAM" bubble below the hook band.
- **C1sam (124-173):** both whole, "HI, I'M SAM!" >= 6 % ON 147, the bubble reaching BEAN's RIGHT ear by 172.
- **C2door (197):** the porthole bonk + the tray + the worker (earmuffs) readable in one frame. **C2mirror (245-250):** the cue card text.
- **C2deli (314-326):** "NOW SERVING" + "YOU" + the ticket in his hand. **C2mail (391-450):** lamp + spotlight head + pool + "UNREAD".
- **C3meme (469-500):** spinner eyes big, head ~40 %, never cropped. **C3say (532):** the point + "SAM!" + Sam's face, no overlap.
- **C4saved (556):** the drawer + "SAVED ✓" >= 6 % + the cheering worker. **C5meet (590-660):** the clasp sparkle, FOLLOW + wink + poof.

## Contract exports (code against these names; the lead merges)
- **story.ts (lead):** TOTAL, FPS, MIX_SAMPLES, SHOTS, CUTS, LOOK_RAMPS, SUN_FROM, shotAt, layersAt, HOOK_* consts, CAP_OFF, PAUSE, BEAT,
  LOOP_N / CYC_P / BEAT_P / BPM, cyc / cycSin / beatPh / pair / keys / spring / grow / popAt / hash2.
  - **nameBubbleAt(t): NameBubble[]** {key "tag"|"hi"|"back", text, typed, place, P (world centre), w (m), k (pop scale), tail, rot, seal,
    squash, dust}: THE STAR PROP; every module that shows a bubble or reacts to it (the door bonk, the tray, the drawer) reads it.
  - **shakeAt** {clasp, pump, warm}; **hookAt** {panic, ask, worry, dart, sweat, gulp, mouthName, eyesUp, nod}; **samAt** {beam, talk, wave,
    wait, delight}; **brainAt** {muffs, mouth, card, punch, trot, jitter, ticket, gulp, startle, cheer}; **servingAt** {roll, flip, you},
    DING_F [314, 326]; **doorAt** {bonk, open, gust}; **trayAt** {flap, dust, web, puff, empty}; **spotAt** {work, spot, aim}; **memeAt**
    {meme, spin, slack, sproing, ping, blink, idea}; **sayAt** {point, shout}; **savedAt** {open, leap, unseal, file, drawer, stamp, cheer};
    **endAt** {warm, sparkle, sign, grin, wink, poof, panic, ask}.
  - Soles: beanSoles, samSoles, guestSoles(i), workerSoles(id, t).
  - Every BEAN_L / SAM_* / SHAKE_C / *_MOUTH / FENCE_Z / HOUSE_X / STRING_* / GRILL_* / PICNIC_C / GUEST_L / HD_* / EYE_WIN_* / MIRROR_C /
    WK_* / SERVE_* / TICKET_C / EAR_* / MAIL_SLOT_C / TRAY_* / CABINET_L / DRAWER_C / WORK_LAMP_C / SPOT_C / WORKER_SC / *_SUN_* constant;
    EAR_OFF / ASK_OFF / ASK_H (BEAN-relative). The BEAN body consts, **NM_PAL** (BZ_PAL alias + compat palettes), camAt / dofAt / CAMS /
    RIDE / KICKS ([197, .001], [556, .0014]).
- **glyph.ts (lead):** drawNameBubble, drawAsk, drawSpinner. **common/HookText.tsx (lead).**
- **sets.ts (a):** Sets. **sets_layout.ts (a):** YARDD, HEADD, worldSun, rigAt, inWatermarkOf, inWatermark (1/3/5), inWatermarkHead (2/4).
  **sets_yard.ts (a):** YardShell, **YARD_WIRES** (V3[][]: the string-light wires; body hangs the bulbs on them). **sets_brain.ts (a):** BrainShell.
- **looks.ts (a):** LOOKS (golden, rehearse, spot, saved), LookDef, SunKey ("yard" | "head"), sunKeyOf. **lightfx.ts (a):** LightFx, fkAt,
  FK {haze, halo, rim, motes, strings, mirror, work, spot, eyeBeams}.
- **body.ts (b):** Body, **grillAt** {C, ...}, **stringBulbsAt**, **mirrorAt** {glass, normal, w, h, bulbs}, **serveSignAt**, **ticketAt**,
  **earDoorAt** {C, porthole, angle, slot}, **trayFaceAt** {rest, label, ...trayAt}, **cabinetAt** {drawer, open, stamp, stampK}, **lampsAt**.
- **props.ts (b):** Props (party + room dressing).
- **cast.ts (c):** castAt, BEAN_SC, beanAt, Who ("bean" | "sam" | "worker" | `guest${n}`), safeTurn(A, dir, keepIndex), headAt, noseAt,
  eyesAt, mouthAt, earAt, **askAt**, handAt, **claspAt**, headScr, **signAt**. **cast_nm_chars.ts (c):** nmChars, nmCharHead.
- **fx.ts (c):** fxAt (the name bubbles per nameBubbleAt, the "?", sparkle, gust, dust puffs, stamp burst, poof, grill smoke). Its header
  holds the exhaustive text list: "YOU FORGOT / THEIR NAME", "SAM", "HI, I'M SAM!", "I'M BEAN!" x2, "NOW SERVING", "YOU", "UNREAD", "SAM!",
  "SAVED ✓", "FOLLOW", "?", the captions. No other text.

## Looks (looks.ts; first pass in place)
| look | where | light |
|---|---|---|
| golden | 1, 3, 5 | the LOW sun over the back fence (268 / 5): warm backlight + rims, long shadows toward the lens, blue shade, haze + motes, the sun disc visible (between the heads in C1hook), faint warm string lights; == the hook (THE LOOP) |
| rehearse | 2 to 391 | the mirror's round bulbs + the hanging work lamp (warm) + the low sun through the two eye windows (270 / 8): backlight + feathered beams |
| spot | 2 from 391-399 | the work lamp OFF, the room cool blue-dark, ONE warm feathered spotlight pool on the UNREAD tray (spotAt), dust motes in the beam |
| saved | 4 | the work lamp back on, warm + bright, the spot on the filing cabinet, a triumphant glow |

## Sandboxes + ownership
Each agent works ONLY in its own sandbox copy, `src/sandboxes/nm_<name>/videos/name/` (with videos/bridge and videos/common; entry
`src/sandboxes/nm_<name>/index.tsx`). The merge base is **/home/user/lookmatch/name_base**.
- Edit ONLY your owned files. You may ADD files with your own prefixes (`sets_nm*` / `lightfx_nm*`, `body_nm*` / `props_nm*` / `ov_*`,
  `cast_nm*` / `fx_nm*`).
- Do NOT edit story.ts, world.ts, Name.tsx, words.ts, genwords.py, glyph.ts or common/HookText.tsx (lead-owned). If you need a state value
  story.ts lacks, derive it locally from W / WF / BEAT and tell the lead.
- Other agents' exports in your sandbox are PLACEHOLDERS with the final names and types. Code against the names; the lead merges.
- Do NOT touch src/videos/name, src/videos/buzz or any other short (copy what you reuse INTO your sandbox), or any other sandbox.
- **Keep CPU use modest (three builders share the machine): few stills, scale 0.4, one render at a time.**

| agent | sandbox | owned files |
|---|---|---|
| a SETS + LOOKS | nm_sets | `sets.ts`, `sets_*.ts` (sets_layout, **sets_yard**, **sets_brain** (placeholders), sets_ph, sets_kit, sets_ghkit, sets_tex, sets_mat, sets_paint, ... + new sets_nm*), `looks.ts`, `lightfx.ts`, `lightfx_*.ts` (lightfx_kit, **lightfx_place** (placeholder) + new lightfx_nm*) |
| b INTERIOR / PROPS + overlays | nm_interior | `body.ts`, `body_*.ts`, `props.ts`, `props_*.ts` (+ new props_nm*), `ov_*.tsx` |
| c CAST + FX | nm_cast | `cast.ts`, `cast_*.ts` (cast_rl_limb, cast_rl_bean, cast_tn_hand, cast_tn_head, cast_tn_kit, ..., **cast_nm_chars** (placeholder) + new cast_nm*), `fx.ts`, `fx_*.ts` (+ new fx_nm*) |
| lead | (src/videos/name) | `story.ts`, `world.ts`, `Name.tsx`, `words.ts` (+ genwords.py), `glyph.ts`, `../common/HookText.tsx`; the cam pass |

### a. SETS + LOOKS (sandbox nm_sets)
The sets_yard / sets_brain / sets_layout / lightfx_place headers are the spec.
- **THE GARDEN PARTY:** a full, closed backyard at golden hour: lawn, a back fence + hedges + trees with the LOW SUN over the fence (the disc
  between the heads in C1hook, below the hook band; in C5meet), the house wall + back door screen-left, a patio, **the 4 string-light poles +
  wires** (YARD_WIRES; body hangs the bulbs), the grill + picnic table spots (body owns the grill object). Nothing tall under the hook band
  in C1hook. No brand names.
- **THE REHEARSAL ROOM:** a cosy backstage dressing room inside his skull (soft, cute, never anatomical: no brain folds, no veins):
  panelled walls, two round EYE WINDOWS (brass rims, lashes as painted trim) looking out at the party, the ceiling rail for the spotlight,
  **the EAR DOOR opening in the right wall + the EAR HALL behind it** (a short corridor with a round end, painted like a backstage hallway:
  NEVER a tube / tunnel of flesh), a rug. Body owns the mirror, deli line, door leaf, slot, tray, cabinet, lamps.
- **Lightfx:** sun haze + motes + rims; the string-light glow (faint); the mirror bulbs' glow; the WORK LAMP cone; THE SPOT POOL (feathered,
  spotAt.spot) + motes in its beam; eye-window beams (feathered). Never a veil over a face or a label.
- Tune the 4 looks to RULE 3. Check the watermark corner in every camera, including glides.

### b. INTERIOR / PROPS + overlays (sandbox nm_interior)
The body.ts / props.ts headers are the spec.
- **Party:** the GRILL (round kettle, ROUND smoke-puff anchor, grillAt), the string-light BULBS on YARD_WIRES (stringBulbsAt), the picnic
  table (a bowl, cups, a cake: no brands).
- **THE ROOM:** the dressing-room MIRROR with round bulbs (mirrorAt: the worker's reflection reads in it), the **DELI LINE** (a red TICKET
  DISPENSER on a post: ticketAt, a "NOW SERVING" sign ON A POLE: serveSignAt, flips + DING 314, lands on "YOU" 326 >= 6 %), **THE EAR DOOR**
  (a round-topped door with a PORTHOLE: earDoorAt; shudders on the bonk 197, BURSTS open 541), **the MAIL SLOT + the "UNREAD" TRAY** (flap
  206, the label >= 6 % ON 445; dust, cobweb), **THE FILING CABINET** (the drawer opens 549, SLAMS 556, the green "SAVED ✓" stamp thumps onto
  its front, cabinetAt), the WORK LAMP (on / off by spotAt.work) + the SPOTLIGHT head on its rail (lampsAt: on 392).
- **Props:** party dressing (cooler, garden chairs, plant pots), room dressing (costume rail, a stool, a coat hook, a prop trunk). No text
  except fx.ts's list.

### c. CAST + FX (sandbox nm_cast)
The cast.ts / cast_nm_chars.ts / fx.ts headers are the spec.
- **BEAN STANDING** (the buzz BEAN repainted: coral SHORT-SLEEVED polo with a white collar, khaki-olive trousers with NO visible pockets, red
  sneakers). **Frame 0 == 695** (hookAt at 0 / endAt at 695).
  - The frozen panicked smile + "?" in the handshake (claspAt, both arms short + bent), "why" (darting eyes, sweat, gulp), the nod + eyes
    up-left + silent "bean... bean..." mouthing (150-173); THE MEME (spinner eyes via glyph drawSpinner on his eye discs, the antenna hair
    sproing 480, ping + blink 500, idea); THE POINT (3/4 index, safeTurn keepIndex) + shout "SAM!" 532; the warm handshake, FOLLOW (LEFT
    hand, high, screen-right), grin, wink 646, poof, the re-clasp + panic (664-695).
- **SAM** (teal short-sleeved shirt, curly dark hair, round glasses, a little taller, beaming; talk / wave (LEFT palm OUT at his side) /
  re-offer / polite wait / delighted).
- **THE WORKER** (tiny BEAN-alike, mustard jumpsuit, FLUFFY PINK EARMUFFS; the cue card "I'M BEAN! / I'M BEAN!" at CHEST height, punch
  245-250, mouthing; the trot to the deli 284-300, ticket + jitter + gulp; startle at 541 (earmuffs pop off), cheer palms up OUT).
- **2 GUESTS** (small, generic, far back at the grill / picnic table, idle sway; never behind or overlapping BEAN or Sam).
- **FX:** the name bubbles per nameBubbleAt (drawNameBubble: the "SAM" near-miss whoosh, typing, drift into the ear, the bonk stars, the
  slot plop, the seal + dust, the leap, the tape pop, the dive into the drawer), the "?" (drawAsk at askAt), the clasp sparkle 590, the gust
  541, dust puffs 450 / 543, the stamp burst 556, the poof, round grill smoke. Never over eyes, never in the hook band 0-75 above .29,
  never in the watermark corner, never cut by a frame edge.

### Cam pass (lead, second wave)
Every key word on a still camera, framed against the merged sets + cast. Known weak points:
- **C1hook:** both heads + the clasp + the sun disc between the heads under a two-line hook; the "?" below .29.
- **C2door / C2mail:** the porthole + mail slot + tray + worker in one frame; then the lamp + spot head + pool + "UNREAD".
- **C2mirror:** the reflection must not double the cue card into mirror-text (mirror the card blank or keep it out of the glass).
- **Shot 4 is only 31 frames:** C4saved must read instantly (door, bubble, drawer, stamp).
- **C3meme:** head ~40 %, eyes big; Sam whole or out. The C5meet -> C1hook loop glide, and CAP_Y per range.

## AUDIO (sound agent; audio = /home/user/name-short/audio/mix.wav, muxed by out/runname.sh with -shortest)

**Pipeline:**
- **Copy the synth pipeline from /home/user/buzz-short/audio** (build.py, dsp.py, instruments.py, sfx_gen.py; NOT its wavs, build.log or
  __pycache__) into **/home/user/name-short/audio/**.
- Own synthesis only: no samples, no downloads, no voice cloning, **no real dial-up recording, no real deli / queue system chime, no OS /
  app notification sound, no recognisable melody of any real song, jingle or ad**. ORIGINAL score + synthesized SFX only.
- Retarget build.py:
  - **FPS 30, TOTAL 695, DUR 23.1667 s, N = 1112000 samples, 48 kHz stereo**
  - `assert TOTAL * SR // FPS == N == 1112000` and `abs(DUR - 695/30) < 1e-6`
  - **CUTS = [0, 173, 469, 541, 572, 695]**; cues keyed off this brief, story.ts BEAT / DING_F / nameBubbleAt / doorAt / trayAt / spotAt /
    memeAt / sayAt / savedAt / endAt, and the beat grid below. Frame f = sample `round(f * 1600)`.
- Voice = ../voice/voice.wav (22.16 s, mono, centred). Use voice.wav / words.json, **NOT the *_raw files**. The 0.8 s pause is already in
  it ("effect." ends 348, "Now" 391).

**Output and checks:**
- Write **mix.wav: exactly 1112000 samples, integrated -15 LUFS, true peak <= -1 dBTP**, plus stems stem_voice, stem_music, stem_sfx,
  stem_amb and stem_hit.
- Verify with ffmpeg ebur128 (integrated + true peak) and with wave (frames == 1112000).

**THE FRAME-0 HIT (channel standard):** a punchy hit ON frame 0 under the hook text, on stem_hit: peak in the first 40 ms: a tight kick + a
comic "record-scratch-freeze" stab (a short synthesized pitch-dip zip + a bright plucked "?" ping), landing ON the bed's downbeat. It is
ALSO the loop landing: 682-694 builds into it (the panic riser).

**THE PARTY AMBIENCE (stem_amb, shots 1 / 3 / 5):** a soft synthesized garden-party bed: a murmur of distant chatter (band-passed, formant-
filtered noise, NO intelligible words), glass clinks (sparse high FM pings), a far bird, the grill's soft sizzle (filtered crackle); the
SAME bed across the 469 / 572 cuts (continuous room tone, gated only by the head shots). Shots 2 / 4 = a muffled "inside the head" version
(heavy low-pass) under the room tone.

**THE BED (music):** a light, bouncy lounge / party pulse at **82.9 BPM** (story BPM; BEAT_P 21.72 frames; **exactly 32 beats per 695-frame
loop**: beat b at round(b x 1112000 / 32) samples, so the loop is sample-exact): brushed kit, upright-bass-like plucks, a warm Rhodes;
ducked under the voice, out on the key hits. Shot 2 = the same groove "backstage" (filtered, a little music-box), from 391 the spot look:
thinned to a low drone + a single bass note; shot 3's meme gets its own cue (below); shot 4 = a short triumphant lift; shot 5 = the bed back.

**Voice on top:** duck music + sfx under every word (-6..-9 dB). Short punchy sfx. No reverb on the narration. Never mask a key word:
- forget names, here's why, hi I'm Sam
- isn't listening, your own name, next in line effect
- now the weird part, didn't forget their name, never heard it
- the fix, say it back, nice to meet you Sam, follow

**Cuts and the loop:** gate everything at the hard cuts with a 3-4 ms gate (the bed may continue across 173 / 469 / 541 / 572 with a timbre
switch, on the beat grid). **THE LOOP:** the last 0.3 s flows into frame 0's sound; no hard tail, no fade to silence.

| frame | cue |
|---|---|
| **0-15** | **THE HIT on frame 0** + the party ambience + the handshake pump (two soft cloth "fff" on the pump beats) |
| **16-46** | **"names" 16: the "SAM" bubble pop (a round "blup") + THE WHOOSH-PAST: a quick stereo whoosh panning left -> right past BEAN's ear (16-30, Doppler-ish pitch drop), fading off screen-right (30-46)**; the "?" pops off (a tiny "pip" 8-14) |
| 47-123 | release 56-64; **"why" 75: a tense pizzicato "tick-tick" for the darting eyes + a cartoon GULP (75-90)**; glides 50-70 / 100-124: soft whooshes |
| **124-172** | Sam's wave; **"hi" 130 / "I'm" 141 / "Sam" 147: three soft typewriter "tak"s as the bubble types on**; BEAN's mouthing (tiny muffled "mm-mm" synth blips 150-173); **THE DRIFT INTO THE EAR 152-172: a slow airy whoosh shrinking + a hollow "fwoomp" as it enters the ear on 172** |
| **173-214** | HARD CUT inside: the muffled party under the backstage room tone; the bubble rushing down the ear hall (a whoosh approaching); **"listening" 197: THE DOOR BONK: a hollow wooden "BONK" + a glassy porthole "tink" + two cartoon "twinkle" stars + the door shudder rattle**; **206: the mail-slot FLAP "clack" + a soft paper "plop" into the tray (206-212) + a tiny tape "zzip" (sealed)** |
| **215-300** | the worker's rehearsal: muffled through earmuffs he can't hear; **"own name" 245-250: a cue-card "whap" punch toward the lens + an eager bouncy synth "boing" (his toes)**; the trot 284-300 (little patter footsteps) |
| **301-347** | **THE DELI LINE: "next" 314: THE TICKET-DISPENSER DING (a bright bell "ding" + a mechanical display flip-clatter); "line" 326: THE "NOW SERVING" CHIME (an original 2-note "bing-bong", NOT any real queue system) as "YOU" lands + a comic gulp**; jittery woodblock ticks (brainAt.jitter) |
| 348-390 | THE PAUSE: the bed thins to the room tone, the worker still muttering (muffled blips), a soft clock-like tick on the beat |
| **391-468** | **"Now" 391: THE TURN: a heavy work-lamp CLICK-OFF (391) then the SPOTLIGHT "KA-CHUNK" + a low electrical hum as it bangs on (392-394)**; the bed drops to a low drone (minor); dust motes (soft glassy shimmer); **"name" 450: a tiny dust "puff"** |
| **469-505** | HARD CUT the party: **THE MEME "THE BUFFERING STARE": THE DIAL-UP / BUFFERING GAG: an original synthesized "connecting" warble (a stepped FSK-like two-tone chirp + a hiss + a rising "handshake" screech, NOT a real modem recording) 469-499, under it a looping 8-step "loading" tick (one per spinner dot)**; **"heard" 480: the antenna hair SPROING (a short spring "boing")**; **500: the PING (a bright "ding!" + a tiny check "tik") + a blink "blip"**; "The fix?" 506: a bright idea "ting" |
| **506-540** | the glide (soft whoosh); **"Say" 532: the "SAM!" shout sting (a bright brass-like synth stab + the bubble "pop")**; a riser into 541 |
| **541-571** | HARD CUT inside: **541: the DOOR BURST (a wooden "BANG" + a gust whoosh)**, earmuffs pop off (two "pomp"s 541-546); the bubble leap (a rising "fwip" 543-548), **548: the tape RIP "zzrt" + a paper crinkle**, the dive into the drawer (a falling whistle 550-555); **"SAVED ✓" 556: THE STAMP: a heavy rubber-stamp "THUNK" + the drawer slam + a short triumphant major chord** (the KICK); the worker's cheer (a tiny "ta-da" 558) |
| **572-651** | HARD CUT the party: the bed back (warm major); the handshake (cloth pumps); **"Sam" 590: a sparkle "shimmer-ting"**; **"follow" 607: a bright proud sting + the sign "bloop"**; **wink 646: a "tink"** |
| **652-694** | **the POOF (652-660: two soft "pff" puffs)**; the glide back 652-678 (a soft whoosh); the re-clasp 668-680 (cloth "fff"); **the panic 682-692: a tense rising riser + the "?" pop (686-693: a "pip")** building INTO frame 0's HIT (THE LOOP) |

## Rules (zero glitches)
- **No pops:** nothing pops within a visible frame; scale or fade things in. Steps happen ONLY at the hard cuts (173, 469, 541, 572).
- **THE PAUSE (348-391):** C2deli holds to 364, the glide to C2mail lands by 386; breathing, motes and the worker's mutter keep moving;
  THE TURN is ON 391.
- **THE LOOP 694 -> 0:** every module draws as a function of the global frame (hookAt / shakeAt / endAt / nameBubbleAt). Frame 694 + 1 ==
  frame 0. Periodic motion uses cyc() / beatPh() (LOOP_N 8 cycles of CYC_P 86.875 frames; 32 beats of BEAT_P 21.72).
- **Camera clearance:** the camera is never inside geometry; only BEAN's / Sam's cards may be within 0.6 m.
- **Hands meet their things exactly** (shared touch points): cast and body / props ALL read story / body. Never offset one locally.
- **Characters fully in frame on the key words** (see Key reads). Heads, the "?" and bubbles stay below the hook text 0-75.
- **No sun-shadow seams on faces.** No hard lightfx edge. No haze over a character, a label or the sign. No dark disc round a head.
- **Poses ease:** no 2-frame pose snaps; finger poses blend per joint; holds end on a readable, funny face.
- **Determinism and hygiene:** no z-fighting; transparent effects on NOINK; pure functions of (id, t); seeded randomness only;
  frustumCulled = false on big or animated meshes; textures <= 2048; canvases redraw only when their content changes (cache bubble /
  glyph textures per text + step).
- **Typecheck** (never the full-project tsc: it can OOM):
  `cd /home/user/remotion-demo && timeout 900 npx tsc --noEmit -p tsconfig.nm.json 2>&1 | grep "sandboxes/nm_<name>" | grep -v TS6133`
- **Stills** (shared CPU: nice -n 15, <= 6 frames per call, ONE render at a time, scale 0.4):
  `cd /home/user/remotion-demo && REMOTION_TMP=/home/user/remotion-tmp BRIDGE_ENTRY=src/sandboxes/nm_<name>/index.tsx COMP=NameShort PROPS='{"noCaptions":true}' nice -n 15 node scripts/bridge-stills.mjs out/name/<name>/x_ <frames> 0.4`
  - Keep the hook text ON when you check 0-75 (`noHook` only to inspect what is under it).
  - The first-pass cameras are rough. Use the `dbg` input prop (sets.ts: `PROPS='{"dbg":{"500":[px,py,pz,lx,ly,lz,fov]}}'`, local to the
    shot's place). Turn it OFF before reporting.
  - Delete scratch stills you no longer need.
- **Check frames:**
  - hook: 0, 1, 4, 10, 16, 22, 30, 40, 50, 60, 70, 75, 85, 100, 110
  - Sam: 124, 130, 136, 141, 147, 152, 160, 166, 172
  - rehearsal room: 173, 185, 197, 200, 206, 212, 219, 234, 245, 250, 265, 282, 292, 302, 314, 320, 326, 340, 364
  - turn: 376, 386, 391, 393, 396, 399, 420, 445, 450, 468
  - meme + say: 469, 472, 480, 490, 499, 500, 504, 510, 520, 526, 532, 538, 540
  - saved: 541, 544, 548, 552, 556, 560, 571
  - meet + follow + loop: 572, 580, 590, 600, 607, 611, 615, 630, 646, 652, 656, 660, 666, 672, 680, 686, 690, 694 (vs 0)
- **Budget:** about 90 minutes. Then typecheck and reply with a report of <= 200 words: what you built, your still paths, and the exact
  positions or contracts you changed or added.
