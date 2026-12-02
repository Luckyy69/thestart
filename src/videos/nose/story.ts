// "Invisible Nose" (why you never see your own nose + why you go blind every time your eyes jump): Bean Stories short #29,
// timed to ~/nose-short/voice/words.json (92 words, last word "now." ends 31.01 s = frame 930; voice.wav 31.21 s). TOTAL 960
// frames (32.0 s) = voice + 1 s (the button: BEAN, cross-eyed at his own nose, walks smack into a lamppost).
// STYLE RULES (channel, binding): 1 SCRIPT strange fact in line one ("Your nose is in everything you see."), climbs to ONE
// twist: you can't see your own eyes move in a mirror: the brain CUTS the picture during every jump and stitches it back, so
// you go blind a few times a second. 2 CAMERA few cuts: travel, LAND, then the key word on a still camera: glides (>= 20
// frames, never a whip) + 2 BLINK WIPES (the viewer's own eyelids close over the frame: the cut hides under the shut lids:
// 56 and 416 = THE TURN) + 3 EYE PORTALS (BEAN's eye -> the LEFT EYE screen in Brain HQ | the mirror-BEAN's eye -> HQ's
// OUTPUT screen | the OUTPUT screen -> BEAN's eye in the park) + 2 HARD CUTS (337: THE PEAK meme; 385: "Sorry." deadpan).
// 3 LIGHT low sun, long shadows, blue shade, haze: the golden afternoon PARK -> the warm dim Brain HQ EDITING SUITE (goes
// pink "NOSE ALERT" on "said it" 306-316) -> pop-art MEME -> HQ -> THE TURN "Now the weird part" (420: under the blink at
// 416): EVERYTHING after is the cool blue side of the day: the BATHROOM at blue dawn (one warm low lamp) -> HQ on the night
// shift (blue monitor glow + one warm desk lamp) -> the PARK at blue dusk (a last warm sun streak, the street lamps on).
// 4 FACES one feeling per line; BEAN's MEME face ONLY at the peak: the hard cut at 337 to BEAN CROSS-EYED, staring at his
// own GIANT NOSE, horrified, on "you can't UNSEE it." (fully on 337, "unsee" 349, "it." ends 366); "Sorry." (385) deadpan.
// Facts (SCRIPT.md): the nose sits in both eyes' view all the time; the brain filters out unchanging input (sensory
// adaptation / Troxler fading: Troxler 1804; Martinez-Conde et al. 2004) and combines the two eyes' views (each eye's nose is
// suppressed); attention brings it back. Saccadic suppression: during each saccade (~3 per second) vision is suppressed and
// the views are stitched together, so you cannot see your own eyes move in a mirror (Matin 1974; Burr, Morrone & Ross 1994;
// Ibbotson & Krekelberg 2011).
// Watermark + captions on (Nose.tsx). World units metres. PLACES (each its own world offset):
//   PARK (0,0,0)    a storybook city PARK in the golden late afternoon (shots 1, 2, 4) and at blue DUSK (shot 8): a winding
//                   path along -z (BEAN's mark BEAN_L on it, facing +z), lawns, a DUCK POND (left), a big shade TREE, an
//                   ICE-CREAM CART (right; generic, no logo), benches, flower beds, the LAMPPOST (LAMP_L) he walks into,
//                   distant trees + rooftops. The low sun rakes ACROSS the path from screen-left: long shadows.
//                   Shot 1 = BEAN's POV walking up the path (camera at his eye height; the nose = fx_vision NoseView overlay).
//   HQ   (1000,0,0) BRAIN HQ: the VISION DEPT. EDITING SUITE (shots 3, 5, 7), a dim cosy cutting room: on the FRONT WALL (z
//                   HQ_FRONT, facing +z) the two round EYE SCREENS (LEYE_L / REYE_L, iris bezels: what each eye sends in;
//                   portal 1 inn = LEYE) over the big round OUTPUT screen (OUT_L: what BEAN "sees"; portal 2 inn + portal 3
//                   out); the EDITOR (a generic bean film editor) stands in front facing us: the big red DELETE plunger
//                   (DELETE_L) at his left hand (screen-right), the INBOX easel of "boring signals" (INBOX_L) at his right
//                   (screen-left: the IGNORED stamps); shot 7: the FILM SPLICER bench (SPLICER_L) wheeled in front of him,
//                   the film strip from both eye screens down through it, the BLACKOUT COUNTER (COUNTER_L) on the bench.
//   BATH (2000,0,0) BEAN's small BATHROOM at blue dawn (shot 6): THE CAMERA IS THE MIRROR (on the sink wall, MIRROR_Z, looking
//                   -z at BEAN): BEAN (BEANM_L, facing +z = into the mirror) in pyjamas with bed hair and a toothbrush, the
//                   SINK in the foreground (SINK_L), the bathroom behind him (tiles, a frosted window with blue dawn, a
//                   shower curtain, a towel, the door, ONE warm low lamp). fx_vision MirrorFrame draws the mirror's own edge +
//                   glass (bevel, sheen, toothpaste flecks) over the frame so it reads as "looking out of the mirror".
import { W } from "./words";
export { W, WF, WE, WORDS } from "./words";

export const FPS = 30;
export const TOTAL = 960;
/** the audio mix length: TOTAL / FPS * 48000 */
export const MIX_SAMPLES = 1536000;
export type V3 = [number, number, number];
export const clamp01 = (x: number) => Math.max(0, Math.min(1, x));
export const smooth = (x: number) => { const u = clamp01(x); return u * u * (3 - 2 * u); };
export const glide = (u: number) => { const x = clamp01(u); return x * x * x * (x * (6 * x - 15) + 10); };
export const LEAD = 2 / FPS;
const fr = (s: number) => Math.round(s * FPS);

export const PARK: V3 = [0, 0, 0];
export const HQ: V3 = [1000, 0, 0];
export const BATH: V3 = [2000, 0, 0];

/** named beat FRAMES (audio cues + key gags). Derived from W where a word drives them: never hard-code seconds elsewhere. */
export const BEAT = {
  // ---- shot 1 THE HOOK (BEAN's POV, the golden park) ----
  your: 0,                           // 0: POV walking up the path: the translucent pink NOSE blob sits bottom-centre (fully on at frame 0)
  nose: fr(W.nose),                  // 8: "Your NOSE": a hand-drawn chalk ring + arrow circles it (noseAt.ring 6-40)
  everything: fr(W.everything),      // 20: "is in EVERYTHING you SEE": the view glides left -> right (14-46): pond, tree, cart: the nose in all of it
  blink1: 47,                        // 47-63: BLINK WIPE 1 (lids close 47-53, shut 53-57, the cut at 56, open 57-63)
  // ---- shot 2 RIGHT NOW (BEAN in the park, facing us) ----
  right: fr(W.right),                // 63: "RIGHT NOW (70).": BEAN points straight at the viewer (point 60-86); YOUR nose ghosts in faintly at the
                                     // bottom of the frame (noseAt shot 2, 66-89); PORTAL 1 (bounce) pushes into his screen-right EYE 84-100
  // ---- shot 3 THE FILTER (Brain HQ, the editing suite) ----
  both: fr(W.both),                  // 100: dissolve 94-106 -> pull back out of the LEFT EYE screen (100-116), glide 116-140 to the wide:
  eyes: fr(W.eyes),                  // 108: "Both EYES can SEE it": each eye screen shows the park with the nose on ITS side (L screen: nose
                                     // lower-right; R screen: lower-left), each nose outlined by a pulsing ring (filterAt.see 104-134)
  deletes: fr(W.deletes),            // 169: "but your brain DELETES it.": the EDITOR slams the big red DELETE plunger (press 166-176), both noses
                                     // are wiped off with an eraser swipe (erase 170-186); the OUTPUT screen = the clean merged view
  ignores: fr(W.ignores),            // 209: glide 190-212 to the INBOX easel: "It IGNORES ANYTHING (221) that NEVER (239) CHANGES (247).":
                                     // three boring-signal cards pop up one at a time (NOSE, SOCKS, CLOCK TICK) and he STAMPS each "IGNORED"
                                     // (stamp 0/1/2 at 211 / 226 / 241)
  said: fr(W.said),                  // 306: glide 286-306 back to the OUTPUT screen: "And now that I've SAID it...": the NOSE card's stamp peels
                                     // off (peel 294-308) and the noses POP BACK on all three screens, HUGE (back 306-318, overshoot), the
                                     // room goes pink NOSE ALERT (306-316), the editor gasps; slow push in on the OUTPUT screen (314-336)
  // ---- shot 4 THE PEAK (HARD CUT, the park, pop-art light) ----
  cut: 337,                          // 337: THE HARD CUT -> BEAN's MEME face, fully on 337: CROSS-EYED, staring down at his own GIANT nose,
  unsee: fr(W.unsee),                // horrified: "you can't UNSEE (349) it." (on "unsee" the nose swells + the eyes cross harder: memeAt.unsee)
  // ---- shot 5 SORRY (HARD CUT, HQ) ----
  sorry: fr(W.sorry),                // 385: the editor, deadpan, holds up a hand-lettered "SORRY" card; one slow shrug (395-410)
  blink2: 404,                       // 404-427: BLINK WIPE 2 = THE TURN (close 404-412, shut 412-417, the cut at 416, open 417-427 fast)
  // ---- shot 6 THE MIRROR (the bathroom at blue dawn: the camera is the mirror) ----
  turn: fr(W.now3),                  // 420: "NOW the WEIRD part.": blue dawn, one warm lamp; BEAN in pyjamas brushing his teeth (brush 416-468)
  mirror: fr(W.mirror),              // 480: slow push 416-462 lands: "LOOK in a MIRROR": he leans in to look (lean 466-476)
  eye: fr(W.eye),                    // 524: "and look from one EYE (524) to the OTHER (534)": his pupils JUMP (SACCADES: 523, 533): instant, no
  other: fr(W.other),                // in-between: the gag; glide 545-562 to the close-up
  move: fr(W.move),                  // 595: "You'll NEVER (571) see your eyes MOVE.": squinting, suspicious, he tries to catch them (jumps 575,
                                     // 584, 592: still instant); PORTAL 2 (bounce) pushes into his screen-right eye 594-612
  // ---- shot 7 CUT + STITCH (HQ, night shift) ----
  jump: fr(W.jump),                  // 642: dissolve 606-618 -> pull back out of the OUTPUT screen (612-632) to the SPLICER: "Every time they
                                     // JUMP," the eye screens' pictures whip-smear (jump 639-650)
  cuts: fr(W.cuts),                  // 663: "your brain CUTS the picture...": SNIP: the editor's giant scissors cut the film strip, the OUTPUT
                                     // screen goes BLACK (663-712), the BLACKOUT COUNTER ticks
  stitches: fr(W.stitches),          // 701: "and STITCHES it back together.": he tapes the strip (tape 700-712): the picture snaps back at 712
  blind: fr(W.blind),                // 764: "You go BLIND a few TIMES a second...": he snips like a mad barber (snips 763, 771, 779): each one
                                     // blacks the OUTPUT screen for 3 frames + a soft full-frame dip (dipAt), the counter racing; PORTAL 3
                                     // (bounce) pushes into the OUTPUT screen 786-802
  // ---- shot 8 THE BUTTON (the park at blue dusk) ----
  notice: fr(W.notice),              // 821: dissolve 796-808 -> pull back out of BEAN's eye (802-818): "and never NOTICE.": he strolls along,
                                     // whistling, oblivious (stroll 818-850, notes)
  okay: fr(W.okay),                  // 854: "OKAY.": he stops; his eyes slowly drift CROSS-EYED onto his own nose (cross 856-868)
  stop: fr(W.stop),                  // 890: "You can STOP looking at your NOSE (913) NOW (921).": he slaps his cheeks (886-896), the eyes uncross ...
  nose2: fr(W.nose2),                // ... and drift right back (904-914); he turns to go, cross-eyed (920-934) ...
  bonk: 935,                         // 935: ... and walks smack into the LAMPPOST: BONK (stars, a wobble), dazed + still cross-eyed to 960
  end: 960,
} as const;

export const FLASHES: number[] = [BEAT.cut]; // the MEME punch (one decaying flash, no strobe)

export type Look = "park" | "hq" | "alert" | "peak" | "dawn" | "night" | "dusk";
export type Place = "park" | "hq" | "bath";
export type ShotDef = { id: number; a: number; b: number; look: Look; place: Place; light: "day" | "golden" };
export const SHOTS: ShotDef[] = [
  { id: 1, a: 0, b: 56, look: "park", place: "park", light: "golden" },     // THE HOOK (BEAN's POV): "Your nose is in everything you see." (0-47) + BLINK 1
  { id: 2, a: 56, b: 100, look: "park", place: "park", light: "golden" },   // RIGHT NOW: "Right now." (63-80): BEAN points at the viewer; PORTAL 1 into his eye
  { id: 3, a: 100, b: 337, look: "hq", place: "hq", light: "golden" },      // THE FILTER: "Both eyes can see it... but your brain deletes it. It ignores anything that never changes. And now that I've said it..." (100-321)
  { id: 4, a: 337, b: 385, look: "peak", place: "park", light: "golden" },  // THE PEAK (HARD CUT): "you can't unsee it." (337-366): the cross-eyed meme
  { id: 5, a: 385, b: 416, look: "hq", place: "hq", light: "golden" },      // SORRY (HARD CUT): "Sorry." (385-401): the editor's deadpan card + BLINK 2
  { id: 6, a: 416, b: 612, look: "dawn", place: "bath", light: "day" },     // THE TURN + MIRROR: "Now the weird part. Look in a mirror, and look from one eye to the other. You'll never see your eyes move." (420-605); PORTAL 2 into the mirror-BEAN's eye
  { id: 7, a: 612, b: 802, look: "night", place: "hq", light: "day" },      // CUT + STITCH: "Every time they jump, your brain cuts the picture... and stitches it back together. You go blind a few times a second..." (624-801); PORTAL 3 into the OUTPUT screen
  { id: 8, a: 802, b: 960, look: "dusk", place: "park", light: "day" },     // THE BUTTON: "and never notice. Okay. You can stop looking at your nose now." (808-930): the stroll, the cross-eyes, the lamppost BONK
];
/** dissolve lengths (frames) INTO shot id: 3, 7, 8 = the eye portals. 2 + 6 = hard cuts hidden under the BLINK wipes; 4 + 5 = hard cuts. */
export const XFADE: Record<number, number> = { 3: 12, 7: 12, 8: 12 };
/** smooth light turns: [fromLook, toLook, f0, f1, place]. world.ts applies every ramp of the shot IN ORDER (chained). */
export const LOOK_RAMPS: [Look, Look, number, number, Place][] = [
  ["hq", "alert", 306, 316, "hq"],             // "said it": the noses pop back: Brain HQ goes pink NOSE ALERT
];
/** shots that share another shot's (frozen) sun: the park (1, 2, 4 share shot 1's), HQ (3, 5, 7 share shot 3's) */
export const SUN_FROM: Record<number, number> = { 2: 1, 4: 1, 5: 3, 7: 3 };
export const shotAt = (f: number) => { for (const s of SHOTS) if (f >= s.a && f < s.b) return s; return SHOTS[SHOTS.length - 1]; };
export const layersAt = (f: number): { id: number; alpha: number }[] => {
  for (const s of SHOTS) {
    const x = XFADE[s.id];
    if (x && f >= s.a - x / 2 && f < s.a + x / 2) return [{ id: s.id - 1, alpha: 1 }, { id: s.id, alpha: (f - (s.a - x / 2) + 1) / (x + 1) }];
  }
  return [{ id: shotAt(f).id, alpha: 1 }];
};
export const shotStart = (id: number) => SHOTS[id - 1].a / FPS;

// ---------------- story state (pure functions of id, t; or of the global frame f for the overlays) ----------------
const ramp = (t: number, t0: number, d: number) => smooth((t - t0) / d);
const T = (f: number) => f / FPS;
const pulse = (t: number, t0: number, up: number, hold: number, down: number) => ramp(t, t0, up) * (1 - ramp(t, t0 + up + hold, down));
/** 0/1 pulse train of `hz` between t0 and t1 (for two-drawing alternations: never a per-frame strobe) */
export const beat2 = (t: number, t0: number, t1: number, hz: number) => (t >= t0 && t < t1 ? (Math.floor((t - t0) * hz * 2) % 2 === 0 ? 1 : 0) : 0);
/** eased piecewise keys [frame, ...values]: holds outside, smooth between neighbours */
export const keys = (f: number, K: number[][]): number[] => {
  if (f <= K[0][0]) return K[0].slice(1);
  for (let i = 0; i < K.length - 1; i++) {
    const A = K[i], B = K[i + 1];
    if (f < B[0]) { const u = smooth((f - A[0]) / (B[0] - A[0])); return A.slice(1).map((v, j) => v + (B[j + 1] - v) * u); }
  }
  return K[K.length - 1].slice(1);
};

/** THE BLINK WIPES (global frame f; Nose.tsx draws fx_vision BlinkWipe): shut (0..1) the viewer's own EYELIDS (upper + lower,
 *  skin-pink with lashes + a soft dark inner edge) close over the frame, FULLY shut for a few frames (the hard cut hides
 *  there: 56 and 416), then open FAST (ease-out) so the new shot shows on the next word ("Right" 63, "Now" 420: >= 60 % open). */
const BLINKS: { c0: number; c1: number; o0: number; o1: number }[] = [{ c0: 47, c1: 53, o0: 57, o1: 63 }, { c0: 404, c1: 412, o0: 417, o1: 427 }];
export const blinkAt = (f: number) => {
  for (const B of BLINKS) {
    if (f < B.c0 || f >= B.o1) continue;
    if (f < B.c1) return { shut: smooth((f - B.c0) / (B.c1 - B.c0)) };
    if (f < B.o0) return { shut: 1 };
    const u = (f - B.o0) / (B.o1 - B.o0); return { shut: Math.pow(1 - u, 3) };
  }
  return { shut: 0 };
};
/** the POV NOSE overlay (global frame f; Nose.tsx draws fx_vision NoseView, shared drawing fx_port drawNoseBlob): k (0..1
 *  opacity), s (size: 1 = ~34 % of the frame width, its tip ~12 % above the bottom edge), ring (0..1 the chalk ring + arrow
 *  "YOUR NOSE" on "nose": draws on 6-14, holds, fades 38-46), bob ([dx, dy] px at 1080x1920: the walk bob, the nose moves WITH
 *  the head, i.e. stays put on screen while the world bobs: tiny), dbl (0..1 the two-eye double image: two faint lobes).
 *  Shot 1: fully on from frame 0 (the hook). Shot 2: YOUR nose, faint, on "Right NOW" (66-89: it is in your view right now). */
export const noseAt = (f: number) => {
  const t = T(f);
  // (QA C#25) a small sway with the walk (2 steps per 30 frames); (QA B#5/#17) bigger (the wings show), shot 2 stronger
  const ph = ((f / 15) % 2) * Math.PI, bob: [number, number] = f < 56 ? [5 * Math.sin(ph), 4 * Math.abs(Math.sin(ph))] : [0, 0];
  if (f < 56) return { k: 1, s: 1.15, ring: pulse(t, T(6), T(8), T(24), T(8)), bob, dbl: 0.6 };
  if (f < 100) return { k: 0.62 * pulse(t, T(66), T(5), T(12), T(6)), s: 1.15, ring: 0, bob, dbl: 0.6 };
  return { k: 0, s: 1, ring: 0, bob: [0, 0] as [number, number], dbl: 0 };
};
/** shot 1 the POV walk: step (0..1 phase of the current step: camera bob, 15 frames per step) */
export const walkAt = (id: number, t: number) => ({ step: id === 1 ? ((t * FPS) / 15) % 1 : 0 });
/** shot 2 RIGHT NOW: point (0..1 BEAN points straight at the viewer, arm toward the lens, 60-86: his screen-LEFT arm, never
 *  across his screen-right eye = the portal face), smirk (0..1 a knowing little smile 64-), still (0..1 face dead still for the
 *  portal push 82-100: the screen-right eye EXACTLY on EYEP_L) */
export const hookAt = (id: number, t: number) => {
  if (id !== 2) return { point: 0, smirk: 0, still: 0 };
  return { point: ramp(t, T(60), T(5)) * (1 - ramp(t, T(80), T(6))), smirk: ramp(t, T(64), T(6)), still: ramp(t, T(82), T(3)) };
};
/** shots 3 + 5 (+ 7) BRAIN HQ's filter: see (0..1 the pulsing rings round each eye screen's nose on "Both eyes" 104-134),
 *  press (0..1 the editor SLAMS the DELETE plunger 166-176), erase (0..1 an eraser swipe wipes the nose off both eye screens
 *  + the OUTPUT screen is the clean merged view 170-186), cardIn(i) (0..1 boring-signal card i (0 NOSE, 1 SOCKS, 2 CLOCK TICK)
 *  pops up into the INBOX easel), stamp(i) (0..1 the editor's stamp arm slams card i), inked(i) (0..1 the red IGNORED mark on
 *  card i), peel (0..1 the NOSE card's IGNORED mark peels off + flutters away 294-308), back (0 .. 1.25 overshoot .. 1: the
 *  noses POP BACK on all three screens, HUGE, 306-318), gasp (0..1 the editor's horror 308-336) */
export const STAMPS = [211, 226, 241];
export const filterAt = (id: number, t: number) => {
  if (id === 5 || id === 7) return { see: 0, press: 0, erase: 1, cardIn: (_i: number) => 1, stamp: (_i: number) => 0, inked: (i: number) => (i === 0 ? 0 : 1), peel: 1, back: id === 5 ? 1 : 0, gasp: 0 };
  if (id !== 3) return { see: 0, press: 0, erase: 0, cardIn: (_i: number) => 0, stamp: (_i: number) => 0, inked: (_i: number) => 0, peel: 0, back: 0, gasp: 0 };
  const f = t * FPS;
  return {
    see: pulse(t, T(104), T(6), T(20), T(8)), press: pulse(t, T(166), T(3), T(4), T(6)), erase: ramp(t, T(170), T(16)),
    cardIn: (i: number) => ramp(t, T(STAMPS[i] - 14), T(8)), stamp: (i: number) => pulse(t, T(STAMPS[i] - 3), T(3), T(2), T(6)), inked: (i: number) => ramp(t, T(STAMPS[i]), T(2)) * (i === 0 ? 1 - ramp(t, T(294), T(14)) : 1),
    peel: ramp(t, T(294), T(14)), back: keys(f, [[306, 0], [313, 1.25], [319, 1]])[0], gasp: ramp(t, T(308), T(6)),
  };
};
/** shot 4 THE PEAK: meme (1 for the whole shot: a STEP at 337 = the first frame; the shot ends on the hard cut at 385, so the
 *  meme NEVER fades: no double exposure), buzz (0/1 frame-pair jitter), unsee (0..1 on "unsee" 347-353: the nose swells +15 %,
 *  the eyes cross harder, a shudder), sweat (0..1 sweat drops + horror lines 340-) */
export const memeAt = (id: number, t: number) => {
  if (id !== 4) return { meme: 0, buzz: 0, unsee: 0, sweat: 0 };
  const f = t * FPS;
  return { meme: 1, buzz: Math.floor(f / 2) % 2, unsee: ramp(t, T(BEAT.unsee - 2), T(6)), sweat: ramp(t, T(340), T(6)) };
};
/** shot 5 SORRY: card (0..1 the editor lifts a hand-lettered "SORRY" card to his chest 385-391: drawn IN his hands), shrug
 *  (0..1 one slow deadpan shrug 395-410) */
export const sorryAt = (id: number, t: number) => {
  if (id !== 5) return { card: 0, shrug: 0 };
  return { card: ramp(t, T(385), T(6)), shrug: pulse(t, T(395), T(5), T(5), T(6)) };
};
/** the frames BEAN's pupils JUMP (saccades) in the mirror: instant 1-frame steps, THE GAG (no in-between, ever) */
export const SACCADES = [523, 533, 575, 584, 592];
const LOOKX = [0, -1, 1, -1, 1, -1];
/** shot 6 THE MIRROR: brush (0..1 toothbrush in his mouth, foamy, sleepy 416-468), lean (0..1 he leans toward the mirror to look
 *  466-476: a small lean, his eye stays on EYEPM_L from 590), look (pupils: -1 at his screen-left .. +1 screen-right: STEPS on
 *  SACCADES), squint (0..1 suspicious squint, trying to catch them move 564-612), frame (0..1 fx_vision MirrorFrame opacity: 1
 *  416-596, it scales out + fades 596-606 as the portal push starts) */
export const mirrorAt = (id: number, t: number) => {
  if (id !== 6) return { brush: 0, lean: 0, look: 0, squint: 0, frame: 0 };
  const f = t * FPS;
  let n = 0;
  for (const s of SACCADES) if (f >= s) n++;
  return { brush: 1 - ramp(t, T(462), T(6)), lean: ramp(t, T(466), T(10)), look: LOOKX[n], squint: ramp(t, T(564), T(6)), frame: 1 - ramp(t, T(596), T(10)) };
};
/** the frames the editor's scissors SNIP the film strip (shot 7) + the OUTPUT screen's blackout spans [f0, f1) */
export const SNIPS = [662, 763, 771, 779];
export const BLACKOUTS: [number, number][] = [[663, 712], [764, 767], [772, 775], [780, 783]];
/** shot 7 CUT + STITCH: jump (0..1 the eye screens' pictures whip-smear sideways on "jump" 639-650), snip (0..1 the scissors
 *  close: pulses on SNIPS), black (0 | 1 the OUTPUT screen is BLACK: BLACKOUTS: a STEP: that is the gag), tape (0..1 he tapes
 *  the strip back 700-712), count (the BLACKOUT COUNTER: COUNT0 + the blackouts so far: it ticks over on each blackout's first
 *  frame, the digits roll over 3 frames), frantic (0..1 the mad-barber snipping 756-786) */
export const COUNT0 = 172797;
export const spliceAt = (id: number, t: number) => {
  if (id !== 7) return { jump: 0, snip: 0, black: 0, tape: 0, count: COUNT0, frantic: 0 };
  const f = t * FPS;
  let snip = 0, n = 0, black = 0;
  for (const s of SNIPS) snip = Math.max(snip, pulse(t, T(s - 2), T(2), T(1), T(4)));
  for (const [a, b] of BLACKOUTS) { if (f >= a) n++; if (f >= a && f < b) black = 1; }
  return { jump: pulse(t, T(639), T(3), T(4), T(4)), snip, black, tape: ramp(t, T(700), T(12)), count: COUNT0 + n, frantic: ramp(t, T(756), T(6)) * (1 - ramp(t, T(784), T(4))) };
};
/** a soft full-frame DIP (global f; Nose.tsx: black at opacity 0.3 * k) on the rapid blackouts only (never the long one, never a
 *  per-frame strobe: 3-frame holds) */
export const dipAt = (f: number) => { for (const [a, b] of BLACKOUTS.slice(1)) if (f >= a && f < b) return 1; return 0; };
/** shot 8 THE BUTTON: x (BEAN's x offset from BEAN_L: he strolls screen-right 818-850, then the fatal steps 922-935 to the
 *  lamppost), stroll (0..1 walk cycle on: 2 drawings on frame pairs), whistle (0..1 pursed lips + fx music notes 818-852),
 *  cross (0..1 his eyes drift CROSS-EYED onto his own nose: on 856-868, off with the slap 890-896, back on 904-914), slap
 *  (0..1 he slaps both cheeks 886-896), go (0..1 he turns screen-right + walks, still cross-eyed 920-935), bonk (0..1 the
 *  lamppost hit 935-947: squash + a recoil), daze (0..1 dazed, wobbly, stars, STILL cross-eyed, a goofy smile 940-960) */
/** (QA2 A#5) BEAN's x at the BONK: his turned face (the head's screen-right edge) meets the pole's surface as seen from C8bonk */
export const X_HIT = 1.0;
export const endAt = (id: number, t: number) => {
  if (id !== 8) return { x: 0, stroll: 0, whistle: 0, cross: 0, slap: 0, go: 0, bonk: 0, daze: 0 };
  const f = t * FPS;
  return {
    x: f < 920 ? keys(f, [[818, 0], [850, 0.55]])[0] : 0.55 + (X_HIT - 0.55) * ((u: number) => 0.35 * u + 0.65 * u * u)(clamp01((f - 920) / (BEAT.bonk - 920))), stroll: Math.max(ramp(t, T(818), T(4)) * (1 - ramp(t, T(848), T(5))), ramp(t, T(920), T(3)) * (1 - ramp(t, T(933), T(2)))),
    whistle: ramp(t, T(818), T(4)) * (1 - ramp(t, T(852), T(4))), cross: keys(f, [[856, 0], [868, 1], [890, 1], [896, 0], [904, 0], [914, 1]])[0],
    slap: pulse(t, T(886), T(3), T(6), T(4)), go: ramp(t, T(920), T(6)), bonk: pulse(t, T(BEAT.bonk), T(2), T(3), T(8)), daze: ramp(t, T(940), T(6)),
  };
};

// ---------------- contract points (local to their place) ----------------
/** THE PARK (local to PARK): BEAN's soles (shots 2, 4, 8: on the path, facing +z), his head centre, his SCREEN-RIGHT EYE = the
 *  PORTAL face of portals 1 (out) + 3 (inn): EYEP_D across (cast draws the eye there in story EYE_PAL; fx lays the crisp
 *  EYEPORT card over it whenever a portal is near: PORTAL_SPANS); the POV camera's eye height + path (shot 1); the LAMPPOST
 *  (base centre; the pole he walks into, its lamp at LAMP_H). The path runs along z (|x| < PATH_HW) through BEAN_L. */
export const BEAN_L: V3 = [0, 0, 0];
export const HEADP_L: V3 = [0, 1.3, 0.035];
export const EYEP_L: V3 = [0.087, 1.311, 0.045];
export const EYEP_D = 0.07;
export const POV_Y = 1.48, POV_Z0 = 5.6, POV_Z1 = 4.2;
export const PATH_HW = 1.0;
export const LAMP_L: V3 = [1.3, 0, -0.08];
export const LAMP_H = 3.2;
/** BRAIN HQ (local to HQ): the front wall (z HQ_FRONT; room x +-HQ_HW, ceiling HQ_H); the round EYE SCREENS (centre, EYE_SD =
 *  the glass diameter; iris bezel round it: drawn with fx_port drawEyeBezel); the OUTPUT screen (OUT_L, OUT_D); the EDITOR's
 *  soles (shots 3, 5: facing +z) and shot 7 (behind the splicer); the DELETE plunger (base; its red cap top at DELETE_Y); the
 *  INBOX easel (base centre; its slanted board faces the camera, card i at cardPoint(i)); the SPLICER bench (base centre, top
 *  SPLICER_Y; shot 7 only); the BLACKOUT COUNTER (centre of its digit window, on the bench, facing +z). */
export const HQ_FRONT = -3.0, HQ_HW = 3.6, HQ_H = 5.4;
export const LEYE_L: V3 = [-0.72, 3.9, -2.92];
export const REYE_L: V3 = [0.72, 3.9, -2.92];
export const EYE_SD = 1.0;
export const OUT_L: V3 = [0, 2.55, -2.92];
export const OUT_D = 1.5;
export const EDITOR_L: V3 = [0.25, 0, -1.55];
export const EDITOR7_L: V3 = [0, 0, -1.75];
export const DELETE_L: V3 = [0.9, 0, -1.4];
export const DELETE_Y = 1.0;
export const INBOX_L: V3 = [-0.48, 0, -1.45];
export const cardPoint = (i: number): V3 => [HQ[0] + INBOX_L[0] - 0.225 + 0.225 * i, HQ[1] + 1.4 - 0.04 * (i % 2), HQ[2] + INBOX_L[2] + 0.06];   // (QA B#8) bigger cards (0.21 x 0.27), a touch higher
export const SPLICER_L: V3 = [0, 0, -1.15];
export const SPLICER_Y = 0.92;
/** (QA2 A#3) the TAPE DISPENSER on the bench (base centre, local HQ): screen-right, by his taping hand */
export const TAPE_L: V3 = [0.36, 0, -0.93];
export const COUNTER_L: V3 = [-0.5, 1.27, -0.92];   // (QA2 A#2) screen-left on a short post at the bench front: clear of both arms, the digits above his arm line
/** THE BATHROOM (local to BATH): BEAN's soles (facing +z, into the mirror), his screen-right eye (portal 2 out face: EYEP_D,
 *  the same offsets as the park), the sink (base centre of the basin unit; counter top SINK_Y), the mirror plane (the camera
 *  sits on / behind it: nothing between z MIRROR_Z - 0.1 and the cameras), the back wall (z BATH_BACK), the side walls (x
 *  +-BATH_HW), the warm low lamp (WARM_L). */
export const BEANM_L: V3 = [0, 0, 0];
export const EYEPM_L: V3 = [BEANM_L[0] + EYEP_L[0], BEANM_L[1] + EYEP_L[1], BEANM_L[2] + EYEP_L[2]];
export const SINK_L: V3 = [0, 0, 0.42];
export const SINK_Y = 0.86;
export const MIRROR_Z = 0.78, BATH_BACK = -1.7, BATH_HW = 1.6;
export const WARM_L: V3 = [-0.55, 1.25, -1.0];   // (QA2 B#15) the lamp head shows between his shoulder and the mirror edge
/** the shared palettes: BEAN's eye (cast's drawn eye, fx's EYEPORT card, the HQ screens' iris bezels: one look; = floaters
 *  IRIS_PAL), the POV nose (fx_vision NoseView, the HQ screens' pictures, the IGNORE card's sketch: one look) */
export const EYE_PAL = { iris: "#b8742a", rim: "#4a2410", fleck: "#f0c060", pupil: "#140c12", sclera: "#fffaf2" };
export const NOSE_PAL = { fill: "#f6b4a2", shade: "#d98a7a", rim: "#b8605a", hi: "#ffe2d6" };

// ---------------- camera (lead / cam owner; FIRST PASS: the cam pass comes after the merge) ----------------
export type Cam = { pos: V3; look: V3; fov: number; roll: number };
/** a camera key: frame, position, look point, fov, roll, vd (log-distance velocity per frame at this key) */
export type CK = { f: number; pos: V3; look: V3; fov: number; roll?: number; vd?: number };
const K = (f: number, pos: V3, look: V3, fov: number, o: { roll?: number; vd?: number } = {}): CK => ({ f, pos, look, fov, ...o });
const at = (o: V3) => (x: number, y: number, z: number): V3 => [o[0] + x, o[1] + y, o[2] + z];
const Pa = at(PARK), Hq = at(HQ), Ba = at(BATH);
const EYEP_W = Pa(...EYEP_L), EYEPM_W = Ba(...EYEPM_L), LEYE_W = Hq(...LEYE_L), OUT_W = Hq(...OUT_L);
// RULE 2: every move is a glide (CAMS, >= 20 frames) or a PORTAL that LANDS before its key word. Key-word frames:
// nose 8 everything 20 see 36 | right 63 now 70 | both 100 eyes 108 see 121 | deletes 169 | ignores 209 anything 221 never 239
// changes 247 | said 306 | UNSEE 349 (THE PEAK, 337) | sorry 385 | NOW 420 (THE TURN) weird 429 | mirror 480 | eye 524 other 534
// | never 571 move 595 | jump 642 cuts 663 stitches 701 together 720 | blind 764 times 779 second 789 | notice 821 | okay 854
// | stop 890 nose 913 now 921.
export type Path = { k: CK[]; rest: [boolean, boolean] };
// ---- PORTALS: a push INTO a round face that continues, across the dissolve, at a matching round face in the next place (same
// normalised dolly line in each face's own basis: the two faces sit at the SAME screen position + size on every frame of the
// dissolve). "bounce" (all three here): push in to kMid at the shot boundary, then PULL BACK from the inn face to kIn.
// (blush QA B #2: no flat single-colour frames: each push stops when the iris / the screen glass spans ~80 % of the frame
// WIDTH (kMid 0.1 / 0.2 / 0.6): the sclera + lashes / the bezel ring still frame it, the fibres + catch-light / the picture read)
type Basis = { r: V3; u: V3; n: V3 };
type Face = { id: number; c: V3; w: number; b: Basis };
type Portal = { f0: number; fm: number; f1: number; kMid: number; kIn: number; bounce: boolean; fov: number; u0: V3; dir: V3; out: Face; inn: Face; aim?: boolean };
const mix3 = (a: V3, b: V3, u: number): V3 => [a[0] + (b[0] - a[0]) * u, a[1] + (b[1] - a[1]) * u, a[2] + (b[2] - a[2]) * u];
const dot = (a: V3, b: V3) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
const sub = (a: V3, b: V3): V3 => [a[0] - b[0], a[1] - b[1], a[2] - b[2]];
const len = (a: V3) => Math.hypot(a[0], a[1], a[2]);
const nrm = (a: V3): V3 => { const l = len(a) || 1; return [a[0] / l, a[1] / l, a[2] / l]; };
const cross = (a: V3, b: V3): V3 => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
/** a face basis whose normal points from the face centre c toward the point `from` (the camera rest position) */
const facing = (c: V3, from: V3): Basis => { const n = nrm(sub(from, c)), r = nrm(cross([0, 1, 0], n)); return { r, u: cross(n, r), n }; };
const inB = (v: V3, b: Basis): V3 => [dot(v, b.r), dot(v, b.u), dot(v, b.n)];
const ofB = (v: V3, b: Basis): V3 => [v[0] * b.r[0] + v[1] * b.u[0] + v[2] * b.n[0], v[0] * b.r[1] + v[1] * b.u[1] + v[2] * b.n[1], v[0] * b.r[2] + v[1] * b.u[2] + v[2] * b.n[2]];
const mkPortal = (f0: number, fm: number, f1: number, kMid: number, kIn: number, bounce: boolean, rest: CK, out: Face, inn: Face): Portal => ({
  f0, fm, f1, kMid, kIn, bounce, fov: rest.fov, out, inn,
  u0: inB([(rest.pos[0] - out.c[0]) / out.w, (rest.pos[1] - out.c[1]) / out.w, (rest.pos[2] - out.c[2]) / out.w], out.b),
  dir: inB(sub(rest.look, rest.pos), out.b),
});
/** (QA A#1) an `aim` portal turns its view axis onto the face centre as it closes in (the same k-curve on both faces, so the
 *  dissolve still matches): the iris is CENTRED + fills the frame at the dissolve, not off in the top-right corner */
const aimDir = (Q: Portal, k: number): V3 => {
  if (!Q.aim) return Q.dir;
  const w = 1 - smooth((k - 0.16) / (0.75 - 0.16)), L = len(Q.dir), c = nrm(Q.u0).map((x) => -x * L) as V3;
  return mix3(Q.dir, c, w);
};
const portalPose = (Q: Portal, side: "out" | "inn", k: number, f: number): CK => {
  const o = Q[side], d = ofB(Q.u0, o.b), v = ofB(aimDir(Q, k), o.b);
  const pos: V3 = [o.c[0] + o.w * k * d[0], o.c[1] + o.w * k * d[1], o.c[2] + o.w * k * d[2]];
  return K(f, pos, [pos[0] + v[0], pos[1] + v[1], pos[2] + v[2]], Q.fov);
};
/** an EXPONENTIAL dolly (constant zoom rate): accelerate INTO the face, rebound OUT of it (fastest at the shot boundary) */
const portalK = (Q: Portal, f: number) => {
  if (!Q.bounce) return Math.pow(Q.kMid, Math.pow(clamp01((f - Q.f0) / (Q.f1 - Q.f0)), 3.2));
  if (Q.aim) {
    // (QA A#1) portal 1: the push is (nearly) home by the dissolve start (fm - 6): only the iris + the bezel cross; it settles
    // on the boundary (no velocity step) and the pull-back is done by "eyes" (108-110)
    if (f <= Q.fm) { const u = clamp01((f - Q.f0) / (Q.fm - Q.f0)); return Math.pow(Q.kMid, 0.94 * smooth(u / 0.72) + 0.06 * u); }
    const v = clamp01((f - Q.fm) / (Q.f1 - Q.fm)); return Q.kMid * Math.pow(Q.kIn / Q.kMid, smooth(v * 1.6));
  }
  if (f <= Q.fm) { const u = clamp01((f - Q.f0) / (Q.fm - Q.f0)); return Math.pow(Q.kMid, u * u); }
  const v = clamp01((f - Q.fm) / (Q.f1 - Q.fm)); return Q.kMid * Math.pow(Q.kIn / Q.kMid, 1 - Math.pow(1 - v, 3));
};
/** a bounce portal whose pull-back lands EXACTLY on the camera position `land` */
const bounceTo = (f0: number, fm: number, f1: number, kMid: number, rest: CK, out: Face, innId: number, innC: V3, innW: number, land: V3): Portal => {
  const P = mkPortal(f0, fm, f1, kMid, 1, true, rest, out, { id: innId, c: innC, w: innW, b: facing(innC, land) });
  return { ...P, kIn: len(sub(land, innC)) / (len(P.u0) * innW) };
};
/** the camera at the end of a bounce portal's pull-back (the inn shot's first CAMS key) */
const landed = (Q: Portal, f: number, d = 0): CK => { const c = portalPose(Q, "inn", Q.kIn, f); return K(f, [c.pos[0], c.pos[1], c.pos[2] + 0.04 * d], c.look, c.fov); };
// ---- shot 1: the POV hook (BEAN's eyes walking up the path, looking -z; the view glides left -> right across the park) ----
const C1a = (f: number, z: number, lx: number, cx = 0, ly = 1.28) => K(f, Pa(cx, POV_Y, z), Pa(lx, ly, z - 7.5), 60);
// ---- shot 2: right now (BEAN facing us on the path; PORTAL 1's rest pose aims 0.3 m below his screen-right eye: face upper-middle) ----
const C2point = (f: number, d = 0) => K(f, [EYEP_W[0] - 0.08, EYEP_W[1] - 0.12, EYEP_W[2] + 2.15 - 0.12 * d], [EYEP_W[0] - 0.09, EYEP_W[1] - 0.3, EYEP_W[2]], 40);
// ---- shot 3: Brain HQ (cameras in front of the editor, looking -z at the front wall of screens) ----
const C3LAND_POS = Hq(0.02, 3.3, 3.05);   // (QA B#10) the pull-back out of the LEFT EYE screen lands here (6 m back), the view turning onto BOTH eye screens by "eyes" (108)
const C3BOTH_LOOK = Hq(0, 3.6, -2.92), C3BOTH_FOV = 50;
const PORTAL1: Portal = { ...bounceTo(84, SHOTS[2].a, 116, 0.1, C2point(84, 1), { id: 2, c: EYEP_W, w: EYEP_D, b: facing(EYEP_W, C2point(84, 1).pos) }, 3, LEYE_W, EYE_SD, C3LAND_POS), aim: true };
const C3wide = (f: number, d = 0) => K(f, Hq(0.24, 2.35, 3.4 - 0.08 * d), Hq(0.24, 2.5, -2.9), 50);
const C3del = (f: number) => K(f, Hq(0.36, 2.3, 2.75), Hq(0.33, 2.52, -2.9), 50);   // (QA B#16) a ~12 % push toward the plunger through the slam + erase (160-186)      // both eye screens + OUTPUT + the editor + DELETE (140-190)
const C3stamp = (f: number, d = 0) => K(f, Hq(-0.31, 1.5, 1.06 - 0.05 * d), Hq(-0.32, 1.38, -1.5), 43);   // (QA B#7/#8) closer + left: card 0 (+ its IGNORED) fully in, the marks bigger   // (cam) close on the easel: the IGNORED marks read  // the editor + the INBOX easel: the IGNORED stamps (212-286)
// (QA B#7/#13) starts left (card 0 + the peel in frame), the push (314-336) drifts right so the easel clears his face
// (QA B#6) tilted lower: the eye screens ride up out of the watermark corner
const C3out = (f: number, d = 0) => K(f, Hq(-0.1 + 0.25 * d, 1.95, 1.7 - 0.6 * d), Hq(-0.13 + 0.25 * d, 1.72 + 0.18 * d, -2.9), 48);         // the OUTPUT screen, the editor gasping below it (306-336: push in)
// ---- shot 4: THE PEAK (the park, hard cut): BEAN's cross-eyed meme head + the giant nose ----
const C4meme = (f: number, d = 0) => K(f, Pa(0.03, 1.36, 1.62 - 0.12 * d), Pa(0.0, 1.22, 0), 46);   // (QA B#14) fov 42 -> 46: the bomb-hands inside the frame
// ---- shot 5: SORRY (HQ, hard cut) ----
const C5sorry = (f: number, d = 0) => K(f, Hq(0.22, 1.56, 1.25 - 0.05 * d), Hq(0.25, 1.46, -1.55), 44);   // (QA B#6) a touch higher: the corner lands on the OUTPUT bezel ring, not its picture
// ---- shot 6: the mirror (the camera IS the mirror: looking -z at BEAN over the sink) ----
const C6mirror = (f: number, d = 0) => K(f, Ba(0.04, 1.3, 2.4 - 0.85 * d), Ba(0.0, 1.18, 0), 44);
const C6close = (f: number, d = 0) => K(f, [EYEPM_W[0] - 0.1, EYEPM_W[1] + 0.03, EYEPM_W[2] + 1.0 - 0.03 * d], [EYEPM_W[0] - 0.09, EYEPM_W[1] - 0.06, EYEPM_W[2]], 42);   // PORTAL 2's rest pose
// ---- shot 7: cut + stitch (HQ, night): the editor at the splicer, the OUTPUT screen over him, the counter on the bench ----
// (QA2 A#4) centred on the OUTPUT screen + the splicer, closer (the editor's head ~10 % of the frame), the eye screens cropped
// at the top; the pull-back lands on C7SPLICE_POS and its view turns onto C7_LOOK after the dissolve (camAt, 618-631)
const C7SPLICE_POS = Hq(-0.1, 1.6, 2.5), C7_LOOK = Hq(-0.06, 2.12, -2.0), C7_FOV = 50;
const PORTAL2 = bounceTo(594, SHOTS[6].a, 632, 0.2, C6close(594, 1), { id: 6, c: EYEPM_W, w: EYEP_D, b: facing(EYEPM_W, C6close(594, 1).pos) }, 7, OUT_W, OUT_D, C7SPLICE_POS);
const C7splice = (f: number, d = 0) => K(f, [C7SPLICE_POS[0], C7SPLICE_POS[1] + 0.02 * d, C7SPLICE_POS[2] - 0.12 * d], C7_LOOK, C7_FOV);
// (QA2 A#4) the mad barber (glide 734-754 in the word gap, still on "blind" 764): closer on the editor + the scissors, the
// counter and the OUTPUT screen still in (its top cropped); portal 3 pushes into the OUTPUT screen from here
const C7near = (f: number, d = 0) => K(f, Hq(-0.24, 1.45, 1.82 - 0.08 * d), Hq(-0.17, 1.56, -2.0), 50);   // tilted down: the eye screens' pictures ride up out of the watermark corner
// ---- shot 8: the button (the park at dusk) ----
const C8LAND_POS = Pa(0.12, 1.25, 2.3);
const PORTAL3 = bounceTo(786, SHOTS[7].a, 818, 0.6, C7near(786, 1), { id: 7, c: OUT_W, w: OUT_D, b: facing(OUT_W, C7near(786, 1).pos) }, 8, EYEP_W, EYEP_D, C8LAND_POS);
const C8lamp = (f: number, d = 0) => K(f, Pa(0.78, 1.28, 3.0 - 0.06 * d), Pa(0.78, 1.12, 0), 46);   // BEAN + the lamppost (full figure)
const C8near = (f: number, d = 0) => K(f, Pa(0.8, 1.3, 2.4 - 0.05 * d), Pa(0.8, 1.16, 0), 46);   // (cam) closer: the cross-eyes, the slap READ; the pole at the right for the BONK
// (QA2 A#5 / B#11) the glide 914-934 (he turns + walks) pulls back + tilts up: BEAN, the pole AND the lamp head (the flicker)
const C8bonk = (f: number, d = 0) => K(f, Pa(0.95, 1.75, 3.3 - 0.06 * d), Pa(1.0, 2.12, 0), 50);
export const CAMS: Record<number, CK[]> = {
  1: [C1a(0, POV_Z0, -1.7), C1a(14, POV_Z0 - 0.35, -1.7), C1a(46, POV_Z1 + 0.25, 3.1, 0.6, 1.5), C1a(56, POV_Z1, 3.1, 0.6, 1.5)],   // (QA C#23) drifting right on the path: the lamppost slides off-centre, clear of the cart,
  2: [C2point(56), C2point(84, 1)],
  3: [K(116, landed(PORTAL1, 116).pos, C3BOTH_LOOK, C3BOTH_FOV), C3wide(138), C3wide(158, 0.4), C3del(184), C3stamp(208), C3stamp(250, 1), C3stamp(286, 1.05), C3out(306), C3out(314), C3out(337, 1)],
  4: [C4meme(337), C4meme(385, 1)],
  5: [C5sorry(385), C5sorry(416, 1)],
  6: [C6mirror(416), C6mirror(462, 1), C6mirror(545, 0.9), C6close(562), C6close(594, 1)],
  7: [C7splice(632), C7splice(734, 0.5), C7near(754), C7near(786, 1)],
  8: [landed(PORTAL3, 818), C8lamp(850), C8near(882), C8near(914, 0.4), C8bonk(934), C8bonk(960, 1)],   // the glide 818-850 trucks right with his stroll and lands on BEAN + the lamppost
};
/** per shot: RIDEs (continuous flights through several keys; used inside [first key, last key]) */
export const RIDE: Record<number, Path[]> = {};
/** the portal pushes (used from their f0 / through the dissolve) */
const PORTALS: Portal[] = [PORTAL1, PORTAL2, PORTAL3];
/** camera shakes: [frame, amplitude] */
const KICKS: [number, number][] = [[169, 0.006], [BEAT.cut, 0.02], [BEAT.unsee, 0.01], [BEAT.cuts, 0.005], [BEAT.bonk, 0.012]];
const camKey = (ks: CK[], f: number): Cam => {
  if (f <= ks[0].f) return { pos: ks[0].pos, look: ks[0].look, fov: ks[0].fov, roll: ks[0].roll ?? 0 };
  let i = 0;
  while (i < ks.length - 2 && f >= ks[i + 1].f) i++;
  const A = ks[i], Bk = ks[Math.min(i + 1, ks.length - 1)];
  if (f >= Bk.f) return { pos: Bk.pos, look: Bk.look, fov: Bk.fov, roll: Bk.roll ?? 0 };
  const Tn = Bk.f - A.f, u = (f - A.f) / Tn, g = glide(u);
  const look = mix3(A.look, Bk.look, g);
  const dA = sub(A.pos, A.look), dB = sub(Bk.pos, Bk.look), lA = len(dA), lB = len(dB);
  const dir = mix3(dA.map((v) => v / lA) as V3, dB.map((v) => v / lB) as V3, g), dl = len(dir);
  const p0 = Math.log(lA), p1 = Math.log(lB), m0 = (A.vd ?? 0) * Tn, m1 = (Bk.vd ?? 0) * Tn, u2 = u * u, u3 = u2 * u;
  const d = Math.exp(p0 * (2 * u3 - 3 * u2 + 1) + m0 * (u3 - 2 * u2 + u) + p1 * (3 * u2 - 2 * u3) + m1 * (u3 - u2));
  return { pos: [look[0] + (dir[0] / dl) * d, look[1] + (dir[1] / dl) * d, look[2] + (dir[2] / dl) * d], look, fov: A.fov + (Bk.fov - A.fov) * g, roll: (A.roll ?? 0) + ((Bk.roll ?? 0) - (A.roll ?? 0)) * g };
};
/** time warp 0..1: eased (zero speed) at a rested end, constant speed at a moving end */
const warp = (u: number, r: [boolean, boolean]) => (r[0] && r[1] ? glide(u) : r[0] ? u * u * (2 - u) : r[1] ? u + u * u - u * u * u : u);
const pathAt = (Q: Path, f: number): Cam => {
  const ks = Q.k, f0 = ks[0].f, f1 = ks[ks.length - 1].f, ft = f0 + warp(clamp01((f - f0) / (f1 - f0)), Q.rest) * (f1 - f0);
  let i = 0;
  while (i < ks.length - 2 && ft >= ks[i + 1].f) i++;
  const A = ks[i], Bk = ks[i + 1], Tn = Bk.f - A.f, u = clamp01((ft - A.f) / Tn), u2 = u * u, u3 = u2 * u;
  const h00 = 2 * u3 - 3 * u2 + 1, h10 = u3 - 2 * u2 + u, h01 = -2 * u3 + 3 * u2, h11 = u3 - u2;
  const tan = (j: number, g: (k: CK) => number) => { const a = ks[Math.max(0, j - 1)], b = ks[Math.min(ks.length - 1, j + 1)]; return (g(b) - g(a)) / (b.f - a.f); };
  const ip = (g: (k: CK) => number) => h00 * g(A) + h10 * Tn * tan(i, g) + h01 * g(Bk) + h11 * Tn * tan(i + 1, g);
  return { pos: [ip((k) => k.pos[0]), ip((k) => k.pos[1]), ip((k) => k.pos[2])], look: [ip((k) => k.look[0]), ip((k) => k.look[1]), ip((k) => k.look[2])], fov: ip((k) => k.fov), roll: 0 };
};
export const camAt = (id: number, f: number): Cam => {
  const Q = (RIDE[id] ?? []).find((q) => f >= q.k[0].f && f <= q.k[q.k.length - 1].f);
  const R = PORTALS.find((r) => (r.out.id === id && f > r.f0) || (r.inn.id === id && f < r.f1));
  const c: Cam = R ? (({ pos, look, fov }) => ({ pos, look, fov, roll: 0 }))(portalPose(R, R.out.id === id ? "out" : "inn", portalK(R, f), f)) : Q ? pathAt(Q, f) : camKey(CAMS[id], f);
  if (R === PORTAL1 && id === 3) {
    // (QA B#10) once the dissolve is over, the pull-back turns from the LEFT EYE screen onto BOTH eye screens (in by 110)
    const w = glide((f - 102) / 7);
    c.look = mix3(c.look, C3BOTH_LOOK, w); c.fov += (C3BOTH_FOV - c.fov) * w;
  }
  if (R === PORTAL2 && id === 7) {
    // (QA2 A#4) once the dissolve is over, the pull-back turns onto the centred splice framing (done by 631, lands 632)
    const w = glide((f - 618) / 13);
    c.look = mix3(c.look, C7_LOOK, w); c.fov += (C7_FOV - c.fov) * w;
  }
  if (id === 1) {
    // the POV walk: a small head bob (2 steps per 30 frames) + a sway; the nose overlay stays put on screen (it moves WITH the head)
    const s = walkAt(id, f / FPS).step * Math.PI * 2;
    c.pos = [c.pos[0] + 0.006 * Math.sin(s / 2), c.pos[1] + 0.012 * Math.abs(Math.sin(s / 2)) - 0.006, c.pos[2]];
  }
  for (const [kf, a] of KICKS) {
    const d = f - kf;
    if (d >= 0 && d < 10) {
      const s = a * Math.sin(Math.PI * d * 0.9) * Math.exp(-d / 3);
      const dist = Math.hypot(c.look[0] - c.pos[0], c.look[1] - c.pos[1], c.look[2] - c.pos[2]);
      c.look = [c.look[0] + s * dist * 0.25, c.look[1] + s * dist * 0.5, c.look[2]];
      c.roll += s * 0.4;
    }
  }
  return c;
};
/** the portal faces (for fx: the crisp EYEPORT card is on from f0 - 8 through the dissolve; body/props: the HQ screens) */
export const PORTAL_SPANS: { f0: number; fm: number; f1: number; out: number; inn: number }[] = PORTALS.map((p) => ({ f0: p.f0, fm: p.fm, f1: p.f1, out: p.out.id, inn: p.inn.id }));
// mild lens blur only (backgrounds must be SHARP): [frame, cInf], linearly blended between keys (no pops)
const DOFK: [number, number][] = [[0, 0.35], [TOTAL, 0.35]];
export const dofAt = (f: number): { cInf: number; focus?: (f: number) => V3 } => {
  let i = 0;
  while (i < DOFK.length - 1 && f >= DOFK[i + 1][0]) i++;
  const A = DOFK[i], Bk = DOFK[Math.min(i + 1, DOFK.length - 1)];
  const u = Bk[0] > A[0] ? clamp01((f - A[0]) / (Bk[0] - A[0])) : 0;
  return { cInf: A[1] + (Bk[1] - A[1]) * u };
};
void mix3;
