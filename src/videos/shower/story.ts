// "Shower Star" (why you sing better in the shower): Bean Stories short #32, timed to ~/shower-short/voice/words.json (61 words,
// last word "too." ends 25.18 s = frame 755; voice.wav 25.36 s). TOTAL 800 frames (26.67 s) = voice + 1.5 s (the button: the
// singer belts in the booth in a shower cap with a rubber duck, BEAN's thumbs up, the engineer grinning).
// STYLE RULES (channel, binding): 1 SCRIPT strange fact in line one ("Your shower is a cheat code for singing."), climbing to
// ONE twist: music studios FAKE shower echo on purpose (they add it to almost every voice you hear), so your favourite singer is
// basically singing in a shower too.
// 2 CAMERA few cuts: travel, LAND, then the key word on a still camera: glides (>= 18 frames, eased, never a whip) inside ONE
// continuous bathroom camera (shots 1-4: SEAMLESS at 67, 163, 268) + 2 HARD CUTS (408 "Bad singer?" the dry hallway; 448 THE PEAK
// meme back in the shower) + 1 CURTAIN WIPE (a giant shower curtain sweeps across the frame, the cut hides under it: 484 = THE
// TURN "Now the weird part") + 1 SEAMLESS change in the studio (659).
// 3 LIGHT low sun, long shadows, blue shade, haze: the steamy BATHROOM in the late afternoon (a LOW WARM SUNBEAM through the
// frosted window, steam haze, BLUE TILE SHADE) -> a golden swell on "deep and rich" (356-368, look "rich") -> the flat, dry
// HALLWAY (look "hall": plain, a bit cold: no magic out here) -> THE PEAK: the shower as a STAGE (look "diva": a hot spotlight
// beam, magenta/gold) -> THE TURN (484, under the curtain wipe): the MOODY STUDIO (look "studio": cool deep blue, warm VU-meter
// + lamp glow) -> on "shower" (734-748, look "booth") the wiped-clear booth window spills warm shower light into the studio.
// 4 FACES one feeling per line; BEAN's MEME face ONLY at the peak: the HARD CUT at 448 ("Not in here."): BEAN as a full DIVA ROCK
// STAR in the shower: eyes shut, head thrown back, belting into a shampoo-bottle mic, shower cap with foam bursting out, sparkles,
// a spotlight; held to the curtain wipe (fully covered 482). "Bad singer?" (408-447) is the DEADPAN setup: BEAN dry in the hall,
// singing badly, the note CRACKS (broken notes fall), a generic cat covers its ears.
// Facts (SCRIPT.md): hard, smooth tiles absorb little sound: the voice reflects many times (a long, dense reverberation) (Cox
// 2014); reverberation blends successive notes and masks small pitch + timing errors; a small room's low-frequency modes boost
// bass notes: fuller, deeper (Everest & Pohlmann); studios add artificial reverb (plate, spring, digital) to almost all
// commercial vocals (Huber & Runstein). The singer is a GENERIC bean: no real singers, no likenesses, no logos, no brands.
// Watermark + captions on (Shower.tsx). World units metres. PLACES (each its own world offset):
//   BATH (0,0,0)       BEAN's tiny BATHROOM in the late afternoon (shots 1-4 one continuous camera; 6 THE PEAK): a bathtub-shower in a
//                      tiled alcove (big glossy tiles), a frosted window low sunbeam, a shower curtain on a rail, a rubber duck on the
//                      tub rim, shampoo bottles in a niche, a steamy mirror over the sink, steam everywhere.
//   STUDIO (1000,0,0)  a MOODY RECORDING STUDIO (shots 7, 8; one continuous camera): a mixing desk with a BIG "ECHO" knob + glowing VU
//                      meters, an ENGINEER bean behind it, the vocal BOOTH behind a big window (FOGGED with steam: the singer is a
//                      pale ghost behind it until BEAN wipes it clear on "shower"), a WALL of speakers / radios / phones.
//   HALL (2000,0,0)    the plain HALLWAY outside the bathroom (shot 5): BEAN dry, the closed bathroom door, a console table + a cat.
import { W } from "./words";
export { W, WF, WE, WORDS } from "./words";

export const FPS = 30;
export const TOTAL = 800;
/** the audio mix length: TOTAL / FPS * 48000 */
export const MIX_SAMPLES = 1280000;
export type V3 = [number, number, number];
export const clamp01 = (x: number) => Math.max(0, Math.min(1, x));
export const smooth = (x: number) => { const u = clamp01(x); return u * u * (3 - 2 * u); };
export const glide = (u: number) => { const x = clamp01(u); return x * x * x * (x * (6 * x - 15) + 10); };
export const LEAD = 2 / FPS;
const fr = (s: number) => Math.round(s * FPS);

export const BATH: V3 = [0, 0, 0];
export const STUDIO: V3 = [1000, 0, 0];
export const HALL: V3 = [2000, 0, 0];

/** named beat FRAMES (audio cues + key gags). Derived from W where a word drives them: never hard-code seconds elsewhere. */
export const BEAT = {
  // ---- shot 1 THE HOOK (the bathroom: the curtain + BEAN's singing silhouette) ----
  your: 0,                           // 0: the steamy bathroom, the closed shower curtain, BEAN's SILHOUETTE singing behind it (shampoo-bottle mic)
  shower: fr(W.shower),              // 8
  cheat: fr(W.cheat),                // 24: "CHEAT CODE (33)": a game-style banner "CHEAT CODE ACTIVATED" pops (cheat 22-30) over the curtain
  code: fr(W.code),
  singing: fr(W.singing),            // 44: "for SINGING.": a pixel "+100 SINGING" pops (plus 44-50); BEAN FLINGS the curtain open like a stage
                                     //     curtain (curtain 46-58: his hand ON its leading edge), revealing himself mid-song in the tub
  // ---- shot 2 BOUNCE (seamless: the camera glides 56-74 into the shower alcove) ----
  tiles: fr(W.tiles),                // 75: "Hard TILES BOUNCE (86) your VOICE (100) BACK (108)...": his voice as a glowing note-WAVE flies to the
  bounce: fr(W.bounce),              //     tiles, hits (a tile FLASHES), ping-pongs wall to wall and comes BACK to him (ECHO_KEYS 84-114)
  over: fr(W.over),                  // 132: "OVER and OVER (146).": faster ping-pong, left-right-left-right (128-158), tiles flashing on every hit
  // ---- shot 3 SMEAR (seamless: glide 150-168 closer) ----
  echoes: fr(W.echoes),              // 169: "The ECHOES SMEAR (179) TOGETHER (188)...": the trailing echo copies blend into one soft glowing RIBBON
  smear: fr(W.smear),                //      looping round BEAN (ribbon 166-200)
  wobbly: fr(W.wobbly),              // 233: "and HIDE (218) every WOBBLY NOTE (245).": a sad, wiggly, OFF-KEY note character pops out of his mouth
  note: fr(W.note),                  //      (wob 231-241), the ribbon SWALLOWS it (swallow 241-250), it comes out STRAIGHT + SHINY (shine 250-262)
  // ---- shot 4 BOOM (seamless: glide 266-288 back to the whole tiny room; 334-356 back in) ----
  tiny: fr(W.tiny),                  // 277: "And the TINY ROOM (287) BOOMS (296) on the LOW NOTES (314)...": the whole tiny bathroom: fat bass notes
  booms: fr(W.booms),                //      leave him as big BASS RINGS, the tiles shake, the RUBBER DUCK hops on the rim, the bottles wobble (296-340)
  low: fr(W.low),
  deep: fr(W.deep),                  // 362: "so you sound DEEP and RICH (382).": his note turns a deep, rich, velvety GOLD (gold 358-376), BEAN puffs
  rich: fr(W.rich),                  //      up proudly (chest 360-372), the light swells golden (LOOK_RAMP bath -> rich 356-368)
  // ---- shot 5 BAD SINGER? (HARD CUT: the dry hallway) ----
  cut1: 408,                         // 408: HARD CUT -> "BAD SINGER? (417)": BEAN DRY in the hallway (his tee, a hairbrush mic), singing badly:
  singer: fr(W.singer),              //      the note CRACKS (crack 417-423: broken notes fall + shatter 418-442), the cat covers its ears (421-429)
  // ---- shot 6 THE PEAK (HARD CUT: back in the shower) ----
  peak: 448,                         // 448: HARD CUT -> "NOT (448) in HERE (458).": BEAN the DIVA ROCK STAR (meme fully on 448), held; the
  here: fr(W.here),                  //      CURTAIN WIPE closes over him 470-482 (the cut at 484 under it)
  // ---- shot 7 THE TURN: THE STUDIO (under the curtain wipe) ----
  turn: fr(W.now),                   // 484: "NOW the WEIRD (492) part.": the curtain sweeps off (484-497) onto the MOODY STUDIO: the engineer at the
  weird: fr(W.weird),                //      desk, the glowing VU meters, the FOGGED booth window (a pale singer shape behind it)
  studios: fr(W.studios),            // 530: "MUSIC STUDIOS FAKE (544) this on PURPOSE (562).": still on the desk: the engineer cranks the BIG
  fake: fr(W.fake),                  //      "ECHO" knob from a little to MAX (knob 546-564), the LED arc lights up
  purpose: fr(W.purpose),
  echo: fr(W.echo),                  // 589: "They ADD ECHO to...": the echo RIBBON pours out of the desk (ribbon 566-596) -> glide 576-598
  almost: fr(W.almost),              // 601: "ALMOST EVERY VOICE (620) you HEAR (633).": the WALL of speakers, radios, phones, a TV, earbuds: they light
  hear: fr(W.hear),                  //      up row by row as the ribbon reaches them (wall 600-638)
  // ---- shot 8 THE BUTTON (seamless: glide 646-674 to the booth window) ----
  favourite: fr(W.favourite),        // 669: "So your FAVOURITE SINGER (680)...": the fogged booth window, the singer a pale ghost behind it
  basically: fr(W.basically),        // 707: "is BASICALLY SINGING (721) in a...": BEAN pops up from behind the desk (rise 698-710) and WIPES the fog
  shower2: fr(W.shower2),            // 735: "SHOWER": the cleared patch REVEALS the singer: SHOWER CAP, a RUBBER DUCK, a SHOWERHEAD mic stand,
  too: fr(W.too),                    //      the booth tiled like a shower, steam (reveal 734-742); "TOO (745).": BEAN turns, THUMBS UP (thumbs 746-758)
  end: 800,
} as const;

export const FLASHES: number[] = [BEAT.peak]; // the MEME punch (one decaying flash, no strobe)

export type Look = "bath" | "rich" | "hall" | "diva" | "studio" | "booth";
export type Place = "bath" | "studio" | "hall";
export type ShotDef = { id: number; a: number; b: number; look: Look; place: Place; light: "day" | "golden" };
export const SHOTS: ShotDef[] = [
  { id: 1, a: 0, b: 67, look: "bath", place: "bath", light: "golden" },       // THE HOOK: "Your shower is a cheat code for singing." (0-58)
  { id: 2, a: 67, b: 163, look: "bath", place: "bath", light: "golden" },     // BOUNCE (seamless): "Hard tiles bounce your voice back... over and over." (67-157)
  { id: 3, a: 163, b: 268, look: "bath", place: "bath", light: "golden" },    // SMEAR (seamless): "The echoes smear together... and hide every wobbly note." (163-256)
  { id: 4, a: 268, b: 408, look: "bath", place: "bath", light: "golden" },    // BOOM (seamless): "And the tiny room booms on the low notes... so you sound deep and rich." (268-394)
  { id: 5, a: 408, b: 448, look: "hall", place: "hall", light: "day" },       // BAD SINGER? (HARD CUT): "Bad singer?" (408-429)
  { id: 6, a: 448, b: 484, look: "diva", place: "bath", light: "golden" },    // THE PEAK (HARD CUT): "Not in here." (448-467) + the CURTAIN WIPE (470-497)
  { id: 7, a: 484, b: 659, look: "studio", place: "studio", light: "day" },   // THE TURN: "Now the weird part. Music studios fake this on purpose. They add echo to almost every voice you hear." (484-643)
  { id: 8, a: 659, b: 800, look: "studio", place: "studio", light: "day" },   // THE BUTTON (seamless): "So your favourite singer... is basically singing in a shower too." (659-755)
];
/** dissolve lengths (frames) INTO shot id. None in this short: 5, 6 = hard cuts; 7 = the cut under the CURTAIN WIPE; 2, 3, 4, 8 =
 *  SEAMLESS (same place, the camera continues: one key list per place) */
export const XFADE: Record<number, number> = {};
/** smooth light turns: [fromLook, toLook, f0, f1, place]. world.ts applies every ramp of the shot IN ORDER (chained). */
export const LOOK_RAMPS: [Look, Look, number, number, Place][] = [
  ["bath", "rich", 356, 368, "bath"],           // "deep and rich": the bathroom swells golden (held to the hard cut at 408)
  ["studio", "booth", 734, 748, "studio"],      // "shower": the wiped booth window spills warm shower light into the moody studio
];
/** shots that share another shot's (frozen) sun: the bathroom (2, 3, 4, 6 share shot 1's), the studio (8 shares 7's) */
export const SUN_FROM: Record<number, number> = { 2: 1, 3: 1, 4: 1, 6: 1, 8: 7 };
export const shotAt = (f: number) => { for (const s of SHOTS) if (f >= s.a && f < s.b) return s; return SHOTS[SHOTS.length - 1]; };
export const layersAt = (f: number): { id: number; alpha: number }[] => {
  for (const s of SHOTS) {
    const x = XFADE[s.id];
    if (x && f >= s.a - x / 2 && f < s.a + x / 2) return [{ id: s.id - 1, alpha: 1 }, { id: s.id, alpha: (f - (s.a - x / 2) + 1) / (x + 1) }];
  }
  return [{ id: shotAt(f).id, alpha: 1 }];
};
export const shotStart = (id: number) => SHOTS[id - 1].a / FPS;
/** the BATHROOM shots 1-4 and the STUDIO shots 7, 8 each share ONE timeline (seamless): their state is a function of the global
 *  time t. Shot 6 (THE PEAK) is the bathroom too, but its own moment (hard cut in): it reads memeAt, not bathAt. */
export const inBath = (id: number) => id >= 1 && id <= 4;
export const inStudio = (id: number) => id === 7 || id === 8;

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

/** THE CURTAIN WIPE (global frame f; Shower.tsx draws fx_vision CurtainWipe): shut (0..1) a giant SHOWER CURTAIN (the bathroom's
 *  own curtain pattern, hanging from big chrome rings on a rail along the frame top, soft vertical folds, an ink outline) is
 *  swept across the frame from screen-RIGHT and COVERS it 100 % while shut = 1 (the cut to the studio hides there), then is
 *  swept off to screen-LEFT (out = true), revealing THE TURN. The leading edge travels <= ~11 % of the frame width per frame
 *  (fx_vision: the edge x = 1200 px * shut, |d shut| <= 0.098 / frame): a 12-frame close + a 13-frame open, each a trapezoid
 *  (accel / decel over 15 % at each end, constant speed between). Shut 100 % from shut0 through the cut (shut1 = the cut frame). */
export const CURTAINS: { close: number; shut0: number; shut1: number; open1: number }[] = [
  { close: 470, shut0: 482, shut1: 483, open1: 495 },
];
/** a trapezoid-velocity ease 0..1 (accel / decel over the fraction a at each end, constant speed 1 / (1 - a) between) */
const trap = (x: number, a = 0.15) => {
  const u = clamp01(x), v = 1 / (1 - a);
  return u < a ? (v * u * u) / (2 * a) : u > 1 - a ? 1 - (v * (1 - u) * (1 - u)) / (2 * a) : v * (u - a / 2);
};
export const curtainAt = (f: number): { shut: number; n: number; out: boolean } => {
  for (let i = 0; i < CURTAINS.length; i++) {
    const N = CURTAINS[i];
    if (f < N.close || f >= N.open1) continue;
    if (f < N.shut0) return { shut: trap((f - N.close) / (N.shut0 - N.close)), n: i + 1, out: false };
    if (f < N.shut1) return { shut: 1, n: i + 1, out: false };
    return { shut: 1 - trap((f - N.shut1) / (N.open1 - N.shut1)), n: i + 1, out: true };
  }
  return { shut: 0, n: 0, out: false };
};

/** (QA A#4) the "L" hits sit on the BACK wall left of the shower niche (x ~ -0.55): the opened curtain bunches in front of the left
 *  alcove wall, so hits there were hidden. A key whose |x| < ALCOVE_HW - 0.05 is a back-wall hit (body + fx place it there).
 *  THE VOICE-WAVE's path in the shower (local to BATH; shots 2-3): [frame, point, what it is: "M" BEAN's mouth (emitted) / "E" his
 *  ear (it comes BACK) / "L" / "R" the alcove's side-wall tiles / "B" the back-wall tiles]. The wave flies in a straight line
 *  key to key (fx draws a glowing arc wave-front + 3 fading trailing COPIES 3 frames apart: the echoes); every L / R / B key is a
 *  HIT: the tile there FLASHES (body hitK) + a ripple ring (fx). Bounce 1 ("bounce" 86): M84 L92 R100 B106 E114. Then "over and
 *  over" (132-157): M128 L133 R138 L143 R148 L153 R158, faster. */
export const ECHO_KEYS: [number, V3, "M" | "E" | "L" | "R" | "B"][] = [
  [84, [0.0, 1.34, -0.78], "M"], [92, [-0.55, 1.62, -1.24], "L"], [100, [0.77, 1.5, -0.9], "R"], [106, [0.05, 1.78, -1.24], "B"], [114, [0.14, 1.46, -0.8], "E"],
  [128, [0.0, 1.34, -0.78], "M"], [133, [-0.5, 1.5, -1.24], "L"], [138, [0.77, 1.66, -0.95], "R"], [143, [-0.58, 1.8, -1.24], "L"], [148, [0.77, 1.78, -0.9], "R"],
  [153, [-0.52, 1.62, -1.24], "L"], [158, [0.77, 1.56, -0.95], "R"],
];
/** the wave's position (local) + its strength at global frame f (on = 0 before the first key / after the last + 8 frames); seg =
 *  the index of the key it is flying TO */
export const echoAt = (f: number): { p: V3; on: number; seg: number } => {
  const K = ECHO_KEYS;
  if (f < K[0][0] || f > K[K.length - 1][0] + 8) return { p: K[0][1], on: 0, seg: 0 };
  let i = 0;
  while (i < K.length - 1 && f >= K[i + 1][0]) i++;
  if (i >= K.length - 1) return { p: K[i][1], on: 1 - clamp01((f - K[i][0]) / 8), seg: i };
  const A = K[i], B = K[i + 1];
  // between bounce 1's return to the ear (114) and the next emission (128) the wave is absorbed: off
  if (A[2] === "E") return { p: A[1], on: 1 - clamp01((f - A[0]) / 4), seg: i + 1 };
  const u = clamp01((f - A[0]) / (B[0] - A[0]));
  return { p: [A[1][0] + (B[1][0] - A[1][0]) * u, A[1][1] + (B[1][1] - A[1][1]) * u, A[1][2] + (B[1][2] - A[1][2]) * u], on: 1, seg: i + 1 };
};
/** hit flash of ECHO_KEYS[i] at global frame f (0..1: up in 1 frame, decays over 7): 0 for non-wall keys */
export const hitK = (i: number, f: number) => {
  const k = ECHO_KEYS[i];
  if (!k || k[2] === "M" || k[2] === "E") return 0;
  const d = f - k[0];
  return d < 0 ? 0 : d < 1 ? 1 : Math.max(0, 1 - (d - 1) / 7);
};

/** THE BATHROOM timeline (shots 1-4, global time t; elsewhere a neutral open-curtain state):
 *  sing (frame-PAIR 0/1: his singing mouth, two drawings), sil (1..0: BEAN reads as a dark SILHOUETTE behind the closed curtain;
 *  fades to his normal card 38-46 while the curtain is still closed), curtain (0 closed .. 1 open: he FLINGS it open 46-58; body
 *  adds a little overshoot settle), cheat (0..1 the "CHEAT CODE ACTIVATED" banner: pops in 22-30, out 56-64), plus (0..1 the
 *  "+100 SINGING" pixel pop 44-50, rising + fading out by 66), waves (0..1 the voice-wave fx are on: 84-160), ribbon (0..1 the
 *  echoes SMEAR into one glowing ribbon 166-200; it fades 286-300 as the camera pulls back), wob (0..1 the WOBBLY note pops out
 *  of his mouth + wobbles toward the ribbon 231-241), swallow (0..1 the ribbon wraps + smooths it 241-250), shine (0..1 it comes
 *  out STRAIGHT + SHINY 250-262, gone by 268), boom (0..1 the BASS: big rings from his chest, the room booms 296-340), shake
 *  (0..1 the tiles' shake amplitude: a hit on each boom, decaying), duck (the rubber duck's hop height, metres: a hop on each
 *  boom), low (0..1 the fat LOW notes 312-340), gold (0..1 his note turns deep + rich GOLD 358-376, held), chest (0..1 BEAN puffs
 *  up proudly, a deep-voice face 360-372, held) */
export const BOOMS = [296, 306, 317, 328];
export const bathAt = (id: number, t: number) => {
  const f = t * FPS;
  if (!inBath(id)) return { sing: 0, sil: 0, curtain: 1, cheat: 0, plus: 0, waves: 0, ribbon: 0, wob: 0, swallow: 0, shine: 0, boom: 0, shake: 0, duck: 0, low: 0, gold: 0, chest: 0 };
  let shake = 0, duck = 0;
  for (const b of BOOMS) { const d = f - b; if (d >= 0 && d < 14) { shake = Math.max(shake, Math.exp(-d / 4)); duck = Math.max(duck, 0.09 * Math.sin((Math.PI * d) / 9) * (d < 9 ? 1 : 0)); } }
  return {
    sing: Math.floor(f / 4) % 2, sil: 1 - ramp(t, T(38), T(8)), curtain: ramp(t, T(46), T(12)),
    cheat: pulse(t, T(22), T(8), T(26), T(8)), plus: pulse(t, T(44), T(6), T(10), T(6)), waves: f >= 84 && f < 166 ? 1 : 0,
    ribbon: ramp(t, T(166), T(34)) * (1 - ramp(t, T(286), T(14))),
    wob: ramp(t, T(231), T(10)), swallow: ramp(t, T(241), T(9)), shine: pulse(t, T(250), T(4), T(8), T(6)),
    boom: pulse(t, T(294), T(4), T(36), T(8)), shake, duck, low: pulse(t, T(312), T(4), T(22), T(6)),
    gold: ramp(t, T(352), T(14)), chest: ramp(t, T(360), T(12)),
  };
};
/** shot 5 THE HALLWAY ("Bad singer?"): sing (frame-PAIR 0/1: his singing mouth), crack (0..1 the note CRACKS 417-423: his face
 *  strains, the note splits), fall (0..1 the broken note halves + shards fall + shatter on the floor 418-442), cat (0..1 the cat
 *  flattens its ears + covers them with its paws 421-429, held), awk (0..1 BEAN freezes, an awkward deadpan look 432-446) */
export const hallAt = (id: number, t: number) => {
  const f = t * FPS;
  if (id !== 5) return { sing: 0, crack: 0, fall: 0, cat: 0, awk: 0 };
  return { sing: f < 417 ? Math.floor(f / 4) % 2 : 0, crack: ramp(t, T(417), T(6)), fall: clamp01((f - 418) / 24), cat: ramp(t, T(421), T(8)), awk: ramp(t, T(432), T(8)) };
};
/** shot 6 THE PEAK: meme (1 for the whole shot: a STEP at 448 = the first frame; the shot ends under the curtain wipe, so the meme
 *  NEVER fades: no double exposure), belt (0..1 the mouth wide open, belting: full 448-468, then a held vibrato), sway (frame-PAIR
 *  0/1: a small rock-star head sway, two drawings), sparkle (frame-PAIR 0/1: the sparkles twinkle), foam (continuous phase 0..1:
 *  the foam hair jiggles), spot (0..1 the spotlight beam: on from 448) */
export const memeAt = (id: number, t: number) => {
  if (id !== 6) return { meme: 0, belt: 0, sway: 0, sparkle: 0, foam: 0, spot: 0 };
  const f = t * FPS;
  return { meme: 1, belt: 1 - 0.25 * ramp(t, T(468), T(6)), sway: Math.floor(f / 4) % 2, sparkle: Math.floor(f / 3) % 2, foam: (f % 24) / 24, spot: 1 };
};
/** THE STUDIO timeline (shots 7-8, global time t): rec (1: the RECORDING lamp over the booth door), knob (the ECHO knob turn 0..1:
 *  KNOB0 "a little" until 546, cranked to MAX 546-564 with a small overshoot settle), grab (0..1 the engineer's hand ON the knob
 *  538-572), ribbon (0..1 the echo ribbon pours out of the booth window over the desk 566-596, on toward the wall), wall (0..1 the
 *  speaker WALL lights up 600-638: wallK(i, n) = the i-th of n gadgets), ghost (continuous 0..1: the singer's pale shape sways
 *  behind the fog), rise (0..1 BEAN pops up from behind the desk 698-710), wipe (0..1 BEAN's wipe clears the fog 712-734: props
 *  clears along WIPE_PATH up to f; cast puts his palm on wipeHand(f)), reveal (0..1 the singer is seen belting in the shower
 *  booth 734-742), thumbs (0..1 BEAN turns to camera + THUMBS UP 746-758), eng (0..1 the engineer's delighted grin + nod 738-750) */
export const KNOB0 = 0.18;
export const studioAt = (id: number, t: number) => {
  const f = t * FPS;
  const Z = { rec: 0, knob: KNOB0, grab: 0, ribbon: 0, wall: 0, ghost: 0, rise: 0, wipe: 0, reveal: 0, thumbs: 0, eng: 0 };
  if (!inStudio(id)) return Z;
  return {
    rec: 1, knob: keys(f, [[546, KNOB0], [562, 1.06], [570, 1]])[0], grab: pulse(t, T(536), T(8), T(26), T(8)),
    ribbon: ramp(t, T(566), T(30)), wall: clamp01((f - 600) / 38), ghost: (f % 60) / 60,
    rise: ramp(t, T(698), T(12)), wipe: clamp01((f - 712) / 22), reveal: ramp(t, T(734), T(8)), thumbs: ramp(t, T(746), T(12)), eng: ramp(t, T(738), T(12)),
  };
};
/** the i-th of n speaker-wall gadgets lights up (0..1), row by row */
export const wallK = (id: number, t: number, i: number, n: number) => clamp01((studioAt(id, t).wall * (n + 4) - i) / 4);
/** BEAN's fog WIPE (local to STUDIO, on the booth window's control-room face z BOOTHWIN_L[2] + 0.03): his palm circles round the
 *  patch centre WIPE_C, the radius growing 0.08 -> 0.36 m, 2.5 turns over 712-734 (a smooth continuous path: no pose snaps).
 *  wipeHand(f) = his palm point (local); props clears the fog along the path from 712 to f (stroke width WIPE_BRUSH). */
// (QA-B A#2/A#3) the patch sits screen-left of BEAN (he stands at its right rim): centre 0.14 m right of the window centre, the radius
// capped at 0.32 so his palm reaches the whole rim with a bent elbow; the path STARTS on the far (left) side and ENDS on the right
// rim beside him (2.5 turns: start angle pi -> end angle 0), so his arm never crosses the patch centre once the singer pops up (732)
export const WIPE_C: V3 = [-0.48, 1.52, -2.17];
export const WIPE_BRUSH = 0.2;
export const WIPE_R0 = 0.08, WIPE_R1 = 0.32;
export const wipeHand = (f: number): V3 => {
  const u = clamp01((f - 712) / 22), a = Math.PI + u * 2.5 * Math.PI * 2, r = WIPE_R0 + (WIPE_R1 - WIPE_R0) * smooth(u);
  return [WIPE_C[0] + Math.cos(a) * r, WIPE_C[1] + Math.sin(a) * r * 0.8, WIPE_C[2]];
};
/** (QA-B A#8/B#18) THE SINGER's lift (m, added to SINGER_L's y): standing (+0.15, a pale ghost through the fog) until BEAN pops up,
 *  ducks below the sill 700-708 (the early patch shows only tiles), then POPS UP into the cleared patch 732-737 ("shower" 735), after BEAN's palm has left the patch's lower half.
 *  cast draws the singer with it, props paints the fog's ghost with it. */
export const singerLift = (f: number) => 0.15 - 0.8 * smooth((f - 700) / 8) * (1 - smooth((f - 732) / 5));
/** the VU meters' needle level (0..1) of meter i at global frame f (a lively, deterministic voice-like bounce) */
export const vuAt = (f: number, i: number) => clamp01(0.45 + 0.22 * Math.sin(f * 0.37 + i * 1.3) + 0.14 * Math.sin(f * 0.91 + i * 2.1) + 0.08 * Math.sin(f * 2.3 + i));

// ---------------- contract points (local to their place) ----------------
/** THE BATHROOM (local to BATH; shots 1-4, 6). A tiny room x +-BATH_HW, ceiling BATH_H, the BACK wall at z BATH_BACK, the door wall
 *  at z BATH_FRONT (behind every camera). Along the back wall: the BATHTUB-SHOWER in a TILED ALCOVE (side walls at x +-ALCOVE_HW
 *  from the back wall to z ALCOVE_Z; the tub base centre TUB_L, TUB_W x TUB_D, rim height TUB_Y); the shower CURTAIN on a rail
 *  (z CURTAIN_Z, rail height RAIL_Y, across the alcove mouth); BEAN STANDING IN THE TUB (soles BEAN_L, head centre HEAD_L, his
 *  singing mouth MOUTH_L: the voice waves leave from here); the SHOWERHEAD (SHOWERHEAD_L, on the back wall, screen-right of his
 *  head: the spray falls BEHIND his head plane); the FROSTED WINDOW in the screen-LEFT alcove wall (WINDOW_L centre, facing +x,
 *  WINDOW_W (along z) x WINDOW_H: the low warm sunbeam slants in across the steam onto BEAN + the back tiles); the shampoo NICHE
 *  in the back wall (NICHE_L); the RUBBER DUCK on the tub rim (DUCK_L); the SINK + steamy MIRROR on the screen-right room wall
 *  (SINK_L, MIRROR_L facing -x). */
export const BATH_HW = 1.5, BATH_H = 2.6, BATH_BACK = -1.25, BATH_FRONT = 3.0;
export const ALCOVE_HW = 0.78, ALCOVE_Z = -0.45;
export const TUB_L: V3 = [0, 0, -0.86];
export const TUB_W = 1.56, TUB_D = 0.78, TUB_Y = 0.55;
export const CURTAIN_Z = -0.44, RAIL_Y = 2.12;
export const BEAN_L: V3 = [0, 0.14, -0.86];
export const HEAD_L: V3 = [0, 1.44, -0.825];
export const MOUTH_L: V3 = [0, 1.34, -0.78];
export const SHOWERHEAD_L: V3 = [0.3, 2.06, -1.1];
export const WINDOW_L: V3 = [-0.78, 1.78, -0.85];
export const WINDOW_W = 0.46, WINDOW_H = 0.56;
export const NICHE_L: V3 = [-0.42, 1.12, -1.25];
export const DUCK_L: V3 = [0.5, TUB_Y, -0.56];
export const SINK_L: V3 = [1.22, 0, 0.75];
export const MIRROR_L: V3 = [1.48, 1.45, 0.75];
/** THE HALLWAY (local to HALL; shot 5): a plain corridor, the back wall at z HALL_BACK (pale wallpaper, two picture frames (simple
 *  landscapes, no people), the CLOSED BATHROOM DOOR screen-left (BATHDOOR_L: a little duck + water-drop sign, no words; a wisp of
 *  steam curling under it), BEAN DRY (soles HB_L, his tee + joggers, singing into a HAIRBRUSH), a CONSOLE table screen-right
 *  (CONSOLE_L, top CONSOLE_Y) with the CAT sitting on it (CAT_L: its base centre on the top). */
export const HALL_HW = 2.5, HALL_H = 2.6, HALL_BACK = -1.0;
export const HB_L: V3 = [-0.1, 0, -0.25];
export const HBHEAD_L: V3 = [-0.1, 1.3, -0.215];
export const BATHDOOR_L: V3 = [-1.25, 0, -0.98];
export const CONSOLE_L: V3 = [0.78, 0, -0.72];
export const CONSOLE_Y = 0.74;
export const CAT_L: V3 = [0.8, CONSOLE_Y, -0.68];
/** THE STUDIO (local to STUDIO; shots 7, 8): a room x +-STUDIO_HW, ceiling STUDIO_H, the BOOTH WALL at z STUDIO_BACK (behind the
 *  desk) with the big BOOTH WINDOW (BOOTHWIN_L centre, BOOTHWIN_W x BOOTHWIN_H; its glass FOGGED with steam on the control-room
 *  side: props) and the booth DOOR (BOOTHDOOR_L, closed; the RECORDING lamp above it RECLAMP_L); THE BOOTH behind the wall (z
 *  STUDIO_BACK .. BOOTH_BACK): tiled like a shower inside (hidden by the fog until the wipe), the SINGER standing (soles SINGER_L)
 *  under the SHOWERHEAD MIC (MIC_L: a chrome showerhead on a boom stand, hanging screen-right of + above the singer's face); the
 *  MIXING DESK (DESK_L base centre, DESK_W x DESK_D, front top DESK_Y, sloping up to a meter bridge at the back: the controls face
 *  +z = the camera) with the BIG ECHO KNOB (ECHO_L: the knob centre on the desk top, ECHO_R the scale ring radius; its face tilts
 *  ~35 deg toward the camera) and the VU METERS (VU_L, two warm-glowing meters on the bridge); the ENGINEER seated BEHIND the
 *  desk facing the camera (seat point ENGINEER_L); THE SPEAKER WALL (SPKWALL_L centre on the screen-right wall, facing -x,
 *  SPKWALL_W along z x SPKWALL_H: shelves of speakers, radios, phones, a TV, a boombox, earbuds, a car radio: all generic);
 *  a warm floor LAMP (LAMP_L, screen-left); BEAN (shot 8: crouched hidden behind the desk, pops up at BEANST_L (soles) by the
 *  window's right half, wipes the fog at WIPE_C). */
export const STUDIO_HW = 3.0, STUDIO_H = 3.0, STUDIO_BACK = -2.2, BOOTH_BACK = -4.4;
export const BOOTHWIN_L: V3 = [-0.62, 1.48, -2.2];
export const BOOTHWIN_W = 1.3, BOOTHWIN_H = 1.06;
export const BOOTHDOOR_L: V3 = [0.75, 0, -2.2];
export const RECLAMP_L: V3 = [0.75, 2.3, -2.14];
export const SINGER_L: V3 = [-0.74, 0, -3.25];   // (QA-B A#3) 8 cm left: her face stays clear of BEAN's palm on the patch's right rim
export const MIC_L: V3 = [-0.5, 1.62, -2.95];
export const DESK_L: V3 = [0.15, 0, -0.95];
export const DESK_W = 2.3, DESK_D = 0.75, DESK_Y = 0.86;
export const ECHO_L: V3 = [-0.35, 0.93, -0.82];
export const ECHO_R = 0.11;
export const VU_L: V3 = [0.55, 1.14, -1.3];
export const SEAT_Y = 0.45;
export const ENGINEER_L: V3 = [0.85, SEAT_Y, -1.62];
export const SPKWALL_L: V3 = [2.95, 1.45, -0.7];
export const SPKWALL_W = 2.6, SPKWALL_H = 2.0;
export const LAMP_L: V3 = [-1.18, 0, -1.85];   // (QA-B B#16) moved into the C7wide frame (its warm pool was off-frame); just off C8booth's left edge
export const BEANST_L: V3 = [-0.12, 0, -1.86];
/** the shared palettes: BEAN's eye (= chili / hangry EYE_PAL), the NOTES (the voice made visible), the ECHO (waves + ribbon), the
 *  TILES (+ their hit flash), the DUCK, the STUDIO (knob, VU, RECORDING lamp) */
export const EYE_PAL = { iris: "#b8742a", rim: "#4a2410", fleck: "#f0c060", pupil: "#140c12", sclera: "#fffaf2" };
export const NOTE_PAL = { note: "#5ad8ff", glow: "#c8f6ff", wobbly: "#a8c84a", shiny: "#fff2a0", gold: "#ffc23a", goldDk: "#b8641a", broken: "#9a98b0", low: "#3a5ad8" };
export const ECHO_PAL = { wave: "#7adcff", ribbon: "#9aeeff", ribbonHi: "#ffffff", ribbonWarm: "#ffd89a" };
export const TILE_PAL = { tile: "#bfe6e2", tileDk: "#8cc4c4", grout: "#6a9aa0", flash: "#f4ffff" };
export const DUCK_PAL = { body: "#ffd23a", bodyDk: "#e8a21a", beak: "#ff7a1a" };
export const STUDIO_PAL = { panel: "#2a2834", label: "#fff0c8", led: "#ffb23a", knob: "#1c1a22", knobCap: "#e8e2d6", pointer: "#ff5a2a", vu: "#ffc86a", rec: "#ff3a2a" };

// ---------------- camera (lead / cam owner; FIRST PASS: the cam pass comes after the merge) ----------------
export type Cam = { pos: V3; look: V3; fov: number; roll: number };
/** a camera key: frame, position, look point, fov, roll, vd (log-distance velocity per frame at this key) */
export type CK = { f: number; pos: V3; look: V3; fov: number; roll?: number; vd?: number };
const K = (f: number, pos: V3, look: V3, fov: number, o: { roll?: number; vd?: number } = {}): CK => ({ f, pos, look, fov, ...o });
const at = (o: V3) => (x: number, y: number, z: number): V3 => [o[0] + x, o[1] + y, o[2] + z];
const Ba = at(BATH), St = at(STUDIO), Ha = at(HALL);
const mix3 = (a: V3, b: V3, u: number): V3 => [a[0] + (b[0] - a[0]) * u, a[1] + (b[1] - a[1]) * u, a[2] + (b[2] - a[2]) * u];
const sub = (a: V3, b: V3): V3 => [a[0] - b[0], a[1] - b[1], a[2] - b[2]];
const len = (a: V3) => Math.hypot(a[0], a[1], a[2]);
// RULE 2: every move is a glide (>= 18 frames), landing before its key word. Key-word frames:
// cheat 24 code 33 singing 44 | tiles 75 bounce 86 voice 100 back 108 | over 132 over 146 | echoes 169 smear 179 together 188 |
// hide 218 wobbly 233 note 245 | tiny 277 room 287 booms 296 low 314 notes 320 | deep 362 rich 382 | bad 408 singer 417 (HARD CUT)
// | not 448 here 458 (THE PEAK, HARD CUT) | now 484 (THE TURN, curtain wipe) weird 492 | music 520 studios 530 fake 544 purpose
// 562 | echo 589 | almost 601 every 611 voice 620 hear 633 | favourite 669 singer 680 | basically 707 singing 721 | shower 735 too 745.
export type Path = { k: CK[]; rest: [boolean, boolean] };
// ---- shots 1-4: the BATHROOM: ONE camera timeline (the seamless boundaries 67 / 163 / 268 cannot jump) ----
/** the hook: the closed curtain + BEAN's silhouette, the alcove whole, the steamy room edges (a slow push 0-48) */
const C1hook = (f: number, d = 0) => K(f, Ba(0.1, 1.48, 2.75 - 0.32 * d), Ba(0.0, 1.32, -0.6), 48);
/** inside the alcove mouth: BEAN in the tub + the back wall + both side walls (the bounce + "over and over") */
const C2stall = (f: number, d = 0) => K(f, Ba(0.0, 1.52, 2.3 - 0.1 * d), Ba(0.0, 1.42, -0.95), 56);
/** closer on BEAN (head + chest + the ribbon round him; the wobbly note's path) */
const C3close = (f: number, d = 0) => K(f, Ba(0.04, 1.56, 1.32 - 0.1 * d), Ba(0.02, 1.46, -0.9), 53); // (QA B#17) fov 50 -> 53: the duck + elbows in frame
/** the whole TINY ROOM (from the door: the tub alcove, the duck, the sink + mirror at the edge) */
const C4room = (f: number, d = 0) => K(f, Ba(0.42, 1.62, 2.62 - 0.12 * d), Ba(0.0, 1.25, -0.7), 56);
/** "deep and rich": BEAN + the golden note */
const C4rich = (f: number, d = 0) => K(f, Ba(0.05, 1.52, 1.3 - 0.1 * d), Ba(0.0, 1.48, -0.9), 50); // (QA B#17) fov 46 -> 50
const BATHCAMS: CK[] = [C1hook(0), C1hook(48, 1), C2stall(74), C2stall(150, 1), C3close(168), C3close(266, 1), C4room(288), C4room(334, 1), C4rich(356), C4rich(408, 1)];
// ---- shot 5: the HALLWAY (deadpan wide: BEAN full figure + the closed bathroom door + the cat) ----
const C5hall = (f: number, d = 0) => K(f, Ha(0.04, 1.3, 3.2 - 0.12 * d), Ha(0.04, 1.05, -0.5), 61); // (QA C#22) fov 57 -> 61: the door sign + the blue panel in frame
// ---- shot 6: THE PEAK (the diva in the shower: head >= 35 % of the frame height, the mic + the cap + the foam in frame) ----
const C6meme = (f: number, d = 0) => K(f, Ba(0.0, 1.52, 1.28 - 0.08 * d), Ba(0.0, 1.62, -0.9), 48);
// ---- shots 7-8: the STUDIO: ONE camera timeline (the seamless boundary 659 cannot jump) ----
/** the turn: the moody studio wide: the desk + the engineer, the fogged booth window, the VU glow, the lamp */
const C7wide = (f: number, d = 0) => K(f, St(0.05, 1.5, 2.9 - 0.25 * d), St(-0.1, 1.3, -1.7), 54);
/** "fake this on purpose": the BIG ECHO knob (+ "ECHO" >= 6 % of the frame height) + the engineer's hand */
const C7knob = (f: number, d = 0) => K(f, St(-0.3, 1.5, -0.05 - 0.04 * d), St(-0.35, 0.93, -0.82), 46);
/** "almost every voice you hear": the speaker WALL (3/4 view) */
const C7wall = (f: number, d = 0) => K(f, St(0.2, 1.55, 1.5 - 0.1 * d), St(2.95, 1.45, -0.8), 50);
/** the button: the booth window (fog -> the wiped patch -> the singer), BEAN at it, the engineer screen-right */
// (QA-B A#3/B#9) square on to the window from a step further back + right: the wiped patch screen-left/centre, BEAN at its right rim
// (never between the lens and the patch), the engineer's grin at the right edge
const C8booth = (f: number, d = 0) => K(f, St(0.2, 1.8, 2.2 - 0.14 * d), St(0.0, 1.4, -2.0), 46);
const STUDIOCAMS: CK[] = [C7wide(484), C7wide(524, 1), C7knob(542), C7knob(576, 1), C7wall(598), C7wall(646, 1), C8booth(674), C8booth(800, 1)];
export const CAMS: Record<number, CK[]> = {
  1: BATHCAMS, 2: BATHCAMS, 3: BATHCAMS, 4: BATHCAMS,
  5: [C5hall(408), C5hall(448, 1)],
  6: [C6meme(448), C6meme(484, 1)],
  7: STUDIOCAMS, 8: STUDIOCAMS,
};
/** per shot: RIDEs (continuous flights through several keys; used inside [first key, last key]). None in the first pass. */
// (QA-B A#6) the knob -> wall glide flies a pulled-back arc (up + back over the desk, the ribbon in frame), never skimming past the
// engineer's head; keys = C7knob(576, 1) and C7wall(598) exactly (the path meets the key timeline at both ends)
export const RIDE: Record<number, Path[]> = {
  7: [{ k: [C7knob(576, 1), K(587, St(0.05, 1.95, 0.95), St(0.75, 1.5, -0.9), 50), C7wall(598)], rest: [true, true] }],
};
/** camera shakes: [frame, amplitude] (the booms, the peak punch) */
const KICKS: [number, number][] = [[BOOMS[0], 0.006], [BOOMS[2], 0.004], [BEAT.peak, 0.015]];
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
  const c: Cam = Q ? pathAt(Q, f) : camKey(CAMS[id], f);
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
/** no portals in this short (kept for the modules' shared API) */
export const PORTAL_SPANS: { f0: number; fm: number; f1: number; out: number; inn: number }[] = [];
// mild lens blur only (backgrounds must be SHARP): [frame, cInf], linearly blended between keys (no pops)
const DOFK: [number, number][] = [[0, 0.3], [TOTAL, 0.3]];
export const dofAt = (f: number): { cInf: number; focus?: (f: number) => V3 } => {
  let i = 0;
  while (i < DOFK.length - 1 && f >= DOFK[i + 1][0]) i++;
  const A = DOFK[i], Bk = DOFK[Math.min(i + 1, DOFK.length - 1)];
  const u = Bk[0] > A[0] ? clamp01((f - A[0]) / (Bk[0] - A[0])) : 0;
  return { cInf: A[1] + (Bk[1] - A[1]) * u };
};
