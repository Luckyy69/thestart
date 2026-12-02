// "Fake Fire" (why chili feels hot when it isn't + why birds don't feel it at all): Bean Stories short #30, timed to
// ~/chili-short/voice/words.json (79 words, last word "allowed." ends 30.80 s = frame 924; voice.wav 30.98 s). TOTAL 960
// frames (32.0 s) = voice + 1.2 s (the button: the NO MAMMALS ALLOWED sign BONKS BEAN and he backs away).
// STYLE RULES (channel, binding): 1 SCRIPT strange fact in line one ("Chili peppers aren't hot."), climbs to ONE twist: birds
// can't feel chili at all, because the pepper WANTS birds to spread its seeds: the burn is a "no mammals allowed" sign.
// 2 CAMERA few cuts: travel, LAND, then the key word on a still camera: glides (>= 20 frames, eased, never a whip) + 2 PORTALS
// (BEAN's open mouth -> the giant LIPS GATE of the tongue world (a DIVE: the push carries on through the lips) | the tongue
// alarm's red beacon LAMP -> Brain HQ's round ALARM screen (bounce)) + 2 HARD CUTS (255: THE PEAK meme; 334: "You sweat.")
// + 1 LEAF WIPE (the cut hides under big jungle leaves sweeping over the frame: 497 = THE TURN) + 2 SEAMLESS shot changes in
// the jungle (6 -> 7 -> 8: same place, the camera never breaks).
// 3 LIGHT low sun, long shadows, blue shade, haze: the golden late-afternoon MARKET STREET -> the warm pink MOUTH (low sun
// shafts through the lips + teeth) -> Brain HQ (dim, warm) -> RED ALARM (238-248) -> pop-art MEME -> the street -> THE TURN
// "Now the weird part" (502, under the leaf wipe at 497): everything after it is the JUNGLE: blue shade, a warm low sun
// RIM from behind the chili bush, haze over the valley.
// 4 FACES one feeling per line; BEAN's MEME face ONLY at the peak: the hard cut at 255 to BEAN with bulging eyes, a
// FLAMETHROWER of cartoon fire out of his mouth, steam from his ears, hair standing up, on "screams FIRE..." (fully on 255,
// "FIRE" 256-273), held to the hard cut at 334; "at room temperature" (285-315) lands DEADPAN: the big calm THERMOMETER beside
// the inferno still reads 21 C.
// Facts (SCRIPT.md): capsaicin doesn't raise temperature; it binds TRPV1, the heat/pain receptor that normally fires above
// ~43 C, so the brain reads "burning" (Caterina et al. 1997; Julius, Nobel 2021); the body reacts as if overheating (sweat,
// tears, runny nose). Birds' TRPV1 is insensitive to capsaicin: they eat chilies painlessly and spread the seeds intact,
// mammals chew and destroy them (Jordt & Julius 2002; Tewksbury & Nabhan 2001 "directed deterrence").
// Watermark + captions on (Chili.tsx). World units metres. PLACES (each its own world offset):
//   STREET (0,0,0)    a storybook MARKET STREET in the golden late afternoon (shots 1, 4, 5): cobbles along z, market stalls
//                     both sides (striped awnings, crates + baskets of chilies, strings of dried red chilies), shopfronts,
//                     bunting, the low sun raking ACROSS the street from screen-left (long shadows). BEAN on his mark BEAN_L
//                     (facing +z), the big calm cartoon THERMOMETER (a character, cast) at THERMO_L to his screen-right.
//   MOUTH (1000,0,0)  INSIDE BEAN's MOUTH (shot 2), shrunk-down scale: a pink TONGUE LANDSCAPE (rolling papillae bumps, the
//                     midline groove) running -z from the giant LIPS GATE (MGATE_L: portal 1 inn) to the dark throat; the
//                     teeth as white cliffs on both sides, the ridged palate overhead; the HERO HEAT ALARM box (ALARM_BOX_L,
//                     its padlock LOCK_L marked "43 C", its round beacon lamp ALARMP_L: portal 2 out) + a field of small alarm
//                     boxes; the chili BURGLAR (cast) picks the lock.
//   HQ (2000,0,0)     BRAIN HQ: the HEAT DESK (shot 3): the front wall's big round ALARM screen (ALARM_L: portal 2 inn) under
//                     a big "FIRE" box sign, the OFFICER (the editor bean re-dressed) at the console, the big red FIRE button
//                     (FIRE_L) at his screen-right hand, two wall SIRENS.
//   JUNGLE (3000,0,0) a JUNGLE RIDGE (shots 6, 7, 8): the hero wild CHILI BUSH (BUSH_L) loaded with glossy red peppers, the
//                     MOTHER PEPPER (a big pepper with a face + leaf arms, cast) on its front, the BIRD's perch branch
//                     (PERCH_L), BEAN at BEANJ_L (screen-left, a glass of milk); beyond the ridge the VALLEY of rolling hills
//                     (the seeds sprout there: SPROUT_L(i)); the NO MAMMALS ALLOWED SIGN on its stake (SIGN_L, props).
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

export const STREET: V3 = [0, 0, 0];
export const MOUTH: V3 = [1000, 0, 0];
export const HQ: V3 = [2000, 0, 0];
export const JUNGLE: V3 = [3000, 0, 0];

/** the two numbers of the film: the room (and the chili) is 21 C; the heat alarm's lock opens at 43 C */
export const TEMP_C = 21;
export const ALARM_C = 43;

/** named beat FRAMES (audio cues + key gags). Derived from W where a word drives them: never hard-code seconds elsewhere. */
export const BEAT = {
  // ---- shot 1 THE HOOK (the market street, golden) ----
  chili: 0,                          // 0: BEAN holds up a big shiny red chili (already up on frame 0); the THERMOMETER beside him
  arent: fr(W.arent),                // 20: "aren't HOT (26)": the thermometer's red column bobs + SETTLES on 21 C (settle 16-30), the
  hot: fr(W.hot),                    //     big "21 C" badge pings (ping 24-34)
  not: fr(W.not),                    // 47: "Not even a LITTLE (60).": the thermometer's slow deadpan SHRUG (shrug 48-66)
  bite: 66,                          // 66: BEAN shrugs "fine then" and BITES the chili (CHOMP 66-72, a bite out of it from 70); mouth hangs
                                     //     open "AAH... wait" (aah 74-80), head dead still from 78: PORTAL 1 (dive) pushes into his MOUTH 80-106
  // ---- shot 2 TONGUE SECURITY (inside the mouth) ----
  tongue: fr(W.tongue),              // 98: dissolve 86-98: the push carries on through the giant LIPS GATE over the tongue landscape
  alarms: fr(W.alarms),              // 125: "has TINY HEAT ALARMS...": glide 106-126 lands on the HERO ALARM box; the alarm field's lamps blink
                                     //      on in a wave (108-128); each box's padlock reads "43 C"
  chili2: fr(W.chili2),              // 167: "and CHILI": the BURGLAR (a red chili-pod bean in a black eye-mask) tiptoes in (sneak 140-170), kneels
  picks: fr(W.picks),                // 176: "PICKS the LOCK (187).": lockpick in + jiggle (pick 174-187) ... CLICK (187): the padlock POPS open,
  lock: fr(W.lock),                  //      the lamp flips RED + starts spinning (red 188-192), the other alarms go red in a wave (192-212);
                                     //      PORTAL 2 (bounce) pushes into the red LAMP 196-214
  // ---- shot 3 BRAIN ALARM (Brain HQ, the heat desk) ----
  brain: fr(W.brain),                // 228: dissolve 208-220 -> pull back out of the round ALARM screen (214-232): "So your BRAIN": the officer jolts
  screams: fr(W.screams),            // 237: "SCREAMS": he screams + SLAMS the FIRE button (press 238-246), the FIRE sign + the sirens light,
                                     //      the room ramps to RED ALARM (238-248)
  // ---- shot 4 THE PEAK (HARD CUT, the street, pop-art) ----
  cut: 255,                          // 255: THE HARD CUT -> BEAN's MEME, fully on 255: bulging eyes, a FLAMETHROWER of cartoon fire from his
  fire: fr(W.fire),                  //      mouth (to screen-left), ear steam, hair standing up: "FIRE..." (256-273)
  room: fr(W.room),                  // 290: "at ROOM TEMPERATURE (297).": the THERMOMETER (screen-right, beside the inferno) DEADPAN: 21 C, its
                                     //      badge pings (deadpan 284-), one slow blink (304-312); the meme holds to the hard cut at 334
  // ---- shot 5 THE REACTIONS (HARD CUT, the street) ----
  sweat: fr(W.sweat),                // 340: "You SWEAT.": SPRINKLER sweat jets from his scalp (sweat 336-372)
  cry: fr(W.cry),                    // 378: "You CRY.": two arcing tear FOUNTAINS (cry 375-410)
  nose: fr(W.nose),                  // 418: "Your NOSE RUNS (425).": his nose sprouts tiny legs (legs 413-423) and RUNS off his face, down + off
  runs: fr(W.runs),                  //      screen-right past the thermometer's feet (run 425-452)
  nothing: fr(W.nothing),            // 463: "For NOTHING.": glide 440-457 to BEAN + the thermometer (still 21 C, a shrug 462-478), a TUMBLEWEED
                                     //      rolls across the street behind (tumble 450-496)
  leaf: 484,                         // 484-510: LEAF WIPE = THE TURN (leaves close 484-493, shut 493-500, the cut at 497, part 500-510)
  // ---- shot 6 THE BIRD (the jungle ridge, blue shade + a warm low rim) ----
  turn: fr(W.now),                   // 502: "NOW the WEIRD part.": the leaves part on the jungle: the CHILI BUSH, BEAN with a big glass of milk
                                     //      (sip 505-540); the BIRD flutters in + lands on the perch (532-552)
  birds: fr(W.birds),                // 560: "BIRDS CAN'T FEEL it at ALL (591).": glide 540-560 closer; the bird plucks + gulps a pepper, totally
  all: fr(W.all),                    //      chill (gulp 0 at 585)
  eat: fr(W.eat),                    // 627: "They EAT the HOTTEST PEPPERS like CANDY (661).": gulps 1-3 (627, 644, 656), a candy sparkle on
  candy: fr(W.candy),                //      "candy" (661-676); BEAN horrified + jealous (horror 600-690)
  // ---- shot 7 THE SEEDS (seamless: the same place, the camera flies on) ----
  because: fr(W.because),            // 695: the bird takes off (690-) over the valley; the camera cranes up + follows (695-736)
  wants: fr(W.wants),                // 717: "the pepper WANTS": the MOTHER PEPPER winks at the bird (wink 715-728)
  spread: fr(W.spread),              // 738: "to SPREAD its SEEDS (749).": seeds drop from the bird (drop 738-756), CHILI PLANTS sprout on the hills
  seeds: fr(W.seeds),                //      in a row behind it (sprout i at 744 + 6 i)
  // ---- shot 8 THE BUTTON (seamless) ----
  burn: fr(W.burn),                  // 793: glide 768-806 back down to the bush: "So the BURN isn't an ACCIDENT (810).": the mother pepper's
                                     //      smug nod (nod 795-810)
  sign: fr(W.sign),                  // 853: "It's a SIGN": she HOISTS a big wooden sign on a stake out of the bush (hoist 846-858, overshoot)
  no: fr(W.no),                      // 893: "that says... NO MAMMALS ALLOWED (911).": "NO MAMMALS ALLOWED" + a crossed-out bean icon, still
  mammals: fr(W.mammals),            //      camera; the bird strolls past under it, unbothered (stroll 888-936); BEAN reads it, red-faced
  bonk: 940,                         // 940: BEAN reaches for one more pepper (reach 926-936): the sign tips down: BONK (stars); he backs away,
  end: 960,                          //      dazed (back 946-960)
} as const;

export const FLASHES: number[] = [BEAT.cut]; // the MEME punch (one decaying flash, no strobe)

export type Look = "street" | "mouth" | "hq" | "alarm" | "peak" | "jungle";
export type Place = "street" | "mouth" | "hq" | "jungle";
export type ShotDef = { id: number; a: number; b: number; look: Look; place: Place; light: "day" | "golden" };
export const SHOTS: ShotDef[] = [
  { id: 1, a: 0, b: 92, look: "street", place: "street", light: "golden" },   // THE HOOK: "Chili peppers aren't hot. Not even a little." (0-72) + the bite + PORTAL 1 (dive) into his mouth
  { id: 2, a: 92, b: 214, look: "mouth", place: "mouth", light: "golden" },   // TONGUE SECURITY: "Your tongue has tiny heat alarms... and chili picks the lock." (91-199); PORTAL 2 into the red lamp
  { id: 3, a: 214, b: 255, look: "hq", place: "hq", light: "golden" },        // BRAIN ALARM: "So your brain screams" (218-251): the FIRE slam, RED ALARM
  { id: 4, a: 255, b: 334, look: "peak", place: "street", light: "golden" },  // THE PEAK (HARD CUT): "FIRE... at room temperature." (256-315): the flamethrower meme + the deadpan 21 C
  { id: 5, a: 334, b: 497, look: "street", place: "street", light: "golden" },// REACTIONS (HARD CUT): "You sweat. You cry. Your nose runs. For nothing." (334-476) + the LEAF WIPE
  { id: 6, a: 497, b: 695, look: "jungle", place: "jungle", light: "day" },   // THE TURN + THE BIRD: "Now the weird part. Birds can't feel it at all. They eat the hottest peppers like candy." (502-676)
  { id: 7, a: 695, b: 784, look: "jungle", place: "jungle", light: "day" },   // THE SEEDS (seamless): "Because the pepper wants birds to spread its seeds." (695-765)
  { id: 8, a: 784, b: 960, look: "jungle", place: "jungle", light: "day" },   // THE BUTTON (seamless): "So the burn isn't an accident. It's a sign that says... no mammals allowed." (784-924) + the BONK
];
/** dissolve lengths (frames) INTO shot id: 2 + 3 = the portals. 4 + 5 = hard cuts; 6 = the cut under the LEAF WIPE; 7 + 8 =
 *  SEAMLESS (same place, the camera continues: shot 7's first CAMS key == shot 6's last, 8's first == 7's last) */
export const XFADE: Record<number, number> = { 2: 12, 3: 12 };
/** smooth light turns: [fromLook, toLook, f0, f1, place]. world.ts applies every ramp of the shot IN ORDER (chained). */
export const LOOK_RAMPS: [Look, Look, number, number, Place][] = [
  ["hq", "alarm", 238, 248, "hq"],             // "screams": the FIRE slam: Brain HQ goes RED ALARM
];
/** shots that share another shot's (frozen) sun: the street (1, 4, 5 share shot 1's), the jungle (6, 7, 8 share shot 6's) */
export const SUN_FROM: Record<number, number> = { 4: 1, 5: 1, 7: 6, 8: 6 };
export const shotAt = (f: number) => { for (const s of SHOTS) if (f >= s.a && f < s.b) return s; return SHOTS[SHOTS.length - 1]; };
export const layersAt = (f: number): { id: number; alpha: number }[] => {
  for (const s of SHOTS) {
    const x = XFADE[s.id];
    if (x && f >= s.a - x / 2 && f < s.a + x / 2) return [{ id: s.id - 1, alpha: 1 }, { id: s.id, alpha: (f - (s.a - x / 2) + 1) / (x + 1) }];
  }
  return [{ id: shotAt(f).id, alpha: 1 }];
};
export const shotStart = (id: number) => SHOTS[id - 1].a / FPS;
/** the jungle shots (6, 7, 8) share ONE timeline (seamless): jungle state is a function of the global time t */
export const inJungle = (id: number) => id >= 6;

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

/** THE LEAF WIPE (global frame f; Chili.tsx draws fx_vision LeafWipe): shut (0..1) big glossy JUNGLE LEAVES (+ a few chili-bush
 *  leaves with red peppers) sweep in from both sides + the bottom and close over the frame, FULLY shut 493-500 (the hard cut at
 *  497 hides there), then part FAST (ease-out) so the jungle shows on "Now" (502: >= 60 % open) */
export const leafAt = (f: number) => {
  if (f < 484 || f >= 509) return { shut: 0 };
  if (f < 493) return { shut: smooth((f - 484) / 9) };
  if (f < 499) return { shut: 1 };
  const u = (f - 499) / 10; return { shut: Math.pow(1 - u, 3) };   // (cam) 66 % open on "Now" (502)
};
/** shot 1 THE HOOK: settle (0..1 the thermometer's red column bobs + settles on 21 C on "aren't hot" 16-30), ping (0..1 the big
 *  "21 C" badge pops 24-34), shrug (0..1 the thermometer's slow deadpan shrug on "Not even a little" 48-66), bite (0..1 BEAN
 *  brings the chili to his mouth + CHOMPS 66-72), bitten (0 | 1 the chili has a bite out of it from 70: a step hidden under the
 *  chomp burst), aah (0..1 his mouth hangs open, eyes widening, "wait..." 74-80; the chili hand drops 72-80, off the mouth),
 *  still (0..1 head dead still for the portal push 78-: the open mouth EXACTLY on MOUTHP_L, MOUTH_D wide) */
export const hookAt = (id: number, t: number) => {
  if (id !== 1) return { settle: 1, ping: 0, shrug: 0, bite: 0, bitten: 1, aah: 0, still: 0 };
  return {
    settle: ramp(t, T(16), T(14)), ping: pulse(t, T(24), T(3), T(4), T(4)), shrug: pulse(t, T(48), T(6), T(6), T(6)),
    bite: pulse(t, T(64), T(4), T(3), T(5)), bitten: t >= T(70) ? 1 : 0, aah: ramp(t, T(74), T(6)), still: ramp(t, T(78), T(3)),
  };
};
/** the thermometer's red column height for a temperature (0 = the bulb top .. 1 = the tube top; the scale runs 0..50 C) */
export const thermoLevel = (c: number) => clamp01(c / 50);
/** shot 2 TONGUE SECURITY: alarmOn(i) (0..1 alarm box i's lamp blinks on: a wave from near to far 108-128), sneak (0..1 the
 *  BURGLAR tiptoes in from screen-left to BURGLAR_L 140-170), kneel (0..1 he crouches at the lock 166-174), pick (0..1 the
 *  lockpick in + jiggling 174-187; jig = a frame-PAIR 0/1), click (0..1 the padlock POPS open on "lock" 187-190: the shackle
 *  springs up), red (0..1 the hero lamp flips RED + its rotor spins 188-192), spin (the lamp rotor angle, radians: turns from
 *  188, one turn per 18 frames), ringOn(i) (0..1 the field's alarms go red in a wave 192-212), grin (0..1 the burglar grins +
 *  tiptoes back 190-214) */
export const ALARM_N = 9;
export const tongueAt = (id: number, t: number) => {
  const f = t * FPS;
  if (id !== 2) return { alarmOn: (_i: number) => 0, sneak: 0, kneel: 0, pick: 0, jig: 0, click: 0, red: 0, spin: 0, ringOn: (_i: number) => 0, grin: 0 };
  return {
    alarmOn: (i: number) => ramp(t, T(108 + 2.2 * i), T(4)), sneak: ramp(t, T(134), T(32)), kneel: ramp(t, T(166), T(8)),
    pick: ramp(t, T(174), T(4)) * (1 - ramp(t, T(188), T(4))), jig: f >= 176 && f < 187 ? Math.floor(f / 2) % 2 : 0,
    click: ramp(t, T(187), T(3)), red: ramp(t, T(188), T(4)), spin: f < 188 ? 0 : ((f - 188) / 18) * Math.PI * 2,
    ringOn: (i: number) => ramp(t, T(192 + 2.2 * i), T(4)), grin: ramp(t, T(190), T(6)),
  };
};
/** shot 3 BRAIN ALARM: see (0..1 the officer jolts, eyes bulging at the ALARM screen 220-228), scream (0..1 his scream 237-252),
 *  press (0..1 he SLAMS the FIRE button 238-246: palm ON the cap at FIRE_Y), sign (0..1 the big "FIRE" box sign lights 240-244:
 *  then holds lit, a slow 8-frame throb, never a strobe), sirens (0..1 the wall sirens on 240-), spin (siren rotor angle) */
export const hqAt = (id: number, t: number) => {
  const f = t * FPS;
  if (id !== 3) return { see: 0, scream: 0, press: 0, sign: 0, sirens: 0, spin: 0 };
  return {
    see: ramp(t, T(220), T(6)), scream: ramp(t, T(236), T(4)), press: pulse(t, T(238), T(3), T(3), T(5)), sign: ramp(t, T(240), T(4)),
    sirens: ramp(t, T(240), T(4)), spin: f < 240 ? 0 : ((f - 240) / 16) * Math.PI * 2,
  };
};
/** shot 4 THE PEAK: meme (1 for the whole shot: a STEP at 255 = the first frame; the shot ends on the hard cut at 334, so the meme
 *  NEVER fades: no double exposure), buzz (0/1 frame-pair jitter), fire (0..1 the FLAMETHROWER: full on from 255, roaring:
 *  flick = frame-pair 0/1 for the 2-drawing flame flicker; it gutters a little after "FIRE" 276-, never off), steam (0..1 ear
 *  steam 257-), deadpan (0..1 the thermometer's deadpan beat on "room temperature" 284-: its "21 C" badge pings), blink (0..1
 *  the thermometer's one slow blink 304-312) */
export const memeAt = (id: number, t: number) => {
  if (id !== 4) return { meme: 0, buzz: 0, fire: 0, flick: 0, steam: 0, deadpan: 0, blink: 0 };
  const f = t * FPS;
  return {
    meme: 1, buzz: Math.floor(f / 2) % 2, fire: 1 - 0.25 * ramp(t, T(276), T(10)), flick: Math.floor(f / 2) % 2, steam: ramp(t, T(257), T(5)),
    deadpan: ramp(t, T(284), T(5)), blink: pulse(t, T(304), T(3), T(2), T(3)),
  };
};
/** shot 5 THE REACTIONS: sweat (0..1 SPRINKLER sweat jets from his scalp 336-372; spin = the sprinkler angle), cry (0..1 two arcing
 *  tear FOUNTAINS 375-410), legs (0..1 the nose sprouts tiny legs 413-423), run (0..1 the nose RUNS off: down his body + off
 *  screen-right past the thermometer's feet 425-452), gone (0..1 his face is nose-less from 425: a blank, puzzled), deadpan
 *  (0..1 "For nothing." 456-), shrug (0..1 the thermometer's second slow shrug 462-478), tumble (0..1 the TUMBLEWEED crosses the
 *  street behind them, screen-left -> right, 450-496) */
export const reactAt = (id: number, t: number) => {
  const f = t * FPS;
  if (id !== 5) return { sweat: 0, spin: 0, cry: 0, legs: 0, run: 0, gone: 0, deadpan: 0, shrug: 0, tumble: 0 };
  return {
    sweat: pulse(t, T(336), T(4), T(28), T(6)), spin: ((f - 336) / 20) * Math.PI * 2, cry: pulse(t, T(375), T(4), T(26), T(6)),
    legs: ramp(t, T(413), T(10)), run: clamp01((f - 425) / 27), gone: ramp(t, T(425), T(4)), deadpan: ramp(t, T(456), T(5)),
    shrug: pulse(t, T(462), T(5), T(6), T(5)), tumble: clamp01((f - 450) / 46),
  };
};
/** the frames the BIRD gulps a hot pepper (pepper i vanishes from the bush on PICKS[i], is gone down its throat by GULPS[i]) */
export const GULPS = [585, 627, 644, 656];
export const PICKS = GULPS.map((g) => g - 6);
/** jungle (shots 6-8, global time): BEAN at BEANJ_L: sip (0..1 he sips a big glass of milk, sulking, 505-540), horror (0..1 jaw
 *  drop, jealous, the milk glass trembling 600-690), read (0..1 he reads the sign, red-faced 870-), reach (0..1 he reaches for
 *  one more pepper anyway 926-936), bonk (0..1 the sign hits his head 940-952: squash + recoil), back (0..1 he backs away,
 *  dazed, screen-left 946-960: x offset BACK_DX), daze (0..1 stars, wobbly 944-) */
export const BACK_DX = -0.2;   // (qa C18) he ends fully in frame
export const beanJAt = (id: number, t: number) => {
  if (!inJungle(id)) return { sip: 0, horror: 0, read: 0, reach: 0, bonk: 0, back: 0, daze: 0 };
  return {
    sip: pulse(t, T(505), T(6), T(22), T(7)), horror: pulse(t, T(600), T(6), T(78), T(8)), read: ramp(t, T(870), T(6)),
    reach: pulse(t, T(926), T(6), T(4), T(5)), bonk: pulse(t, T(BEAT.bonk), T(2), T(3), T(7)), back: ramp(t, T(946), T(14)), daze: ramp(t, T(944), T(5)),
  };
};
/** the BIRD's flight path (local to JUNGLE: [frame, x, y, z]); between 784 and 886 it is off-screen far over the valley; it walks
 *  back in from screen-left for the stroll (888-936 along z 0.55: (cam) in front of BEAN (z 0.4), its feet above the caption band, x -1.5 -> 1.6) */
const BIRD_K: number[][] = [
  // (qa B11) it flutters in from just off screen-right at mid-height (inside C6wide by ~528) and lands on the forward perch
  [520, 1.7, 1.9, 0.15], [552, 1.0, 1.5, -0.12], [690, 1.0, 1.5, -0.12],
];
/** (qa B5/B6) the take-off + the valley: a continuous (Catmull-Rom) flight: it HOVERS above the bush, in frame, through the
 *  mother's wink (704-728, C6up), then swoops down past the lens over the lip (734-746: the seeds fall from it, big) and away
 *  over the sprout row down the valley */
const BIRD_FLY: number[][] = [
  [690, 1.0, 1.5, -0.12], [704, 1.1, 2.0, -0.25], [716, 1.0, 2.15, -0.35], [728, 0.75, 2.1, -0.4], [734, 0.9, 2.3, -1.8],
  [740, 1.0, 1.2, -3.4], [746, 0.9, 0.3, -4.4], [752, 1.5, -0.4, -5.4], [762, 3.0, -1.4, -7.4], [772, 5.6, -2.3, -10.4], [784, 8.5, -2.6, -14],
];
/** Catmull-Rom through [frame, ...values] keys (velocity continuous: no stop at each key); zero velocity at the first key */
const keysCR = (f: number, K: number[][]): number[] => {
  if (f <= K[0][0]) return K[0].slice(1);
  const n = K.length;
  if (f >= K[n - 1][0]) return K[n - 1].slice(1);
  let i = 0; while (i < n - 2 && f >= K[i + 1][0]) i++;
  const A = K[i], Bk = K[i + 1], Tn = Bk[0] - A[0], u = (f - A[0]) / Tn, u2 = u * u, u3 = u2 * u;
  const tan = (j: number, c: number) => (j === 0 ? 0 : (K[Math.min(n - 1, j + 1)][c] - K[j - 1][c]) / (K[Math.min(n - 1, j + 1)][0] - K[j - 1][0]));
  return A.slice(1).map((v, c) => (2 * u3 - 3 * u2 + 1) * v + (u3 - 2 * u2 + u) * Tn * tan(i, c + 1) + (-2 * u3 + 3 * u2) * Bk[c + 1] + (u3 - u2) * Tn * tan(i + 1, c + 1));
};
/** jungle (shots 6-8, global time): pos (the bird's world centre), mode ("fly" | "perch" | "walk" | "away"), flap (frame-pair
 *  0/1 wing drawing), land (0..1 the landing on the perch 544-552), pluck(i) (0..1 the beak grabs pepper i: PICKS[i]-..), gulp(i)
 *  (0..1 pepper i goes down: a cartoon gulp bulge, GULPS[i]), chill (0..1 its blissful, totally unbothered face 586-), candy
 *  (0..1 the candy sparkle on "candy" 661-676), stroll (0..1 the stroll past the sign 888-936) */
export const birdAt = (id: number, t: number) => {
  const f = t * FPS;
  const at = (x: number, y: number, z: number): V3 => [JUNGLE[0] + x, JUNGLE[1] + y, JUNGLE[2] + z];
  const flap = Math.floor(f / 2) % 2;
  const pluck = (i: number) => pulse(t, T(PICKS[i] - 3), T(3), T(2), T(4)), gulp = (i: number) => pulse(t, T(GULPS[i] - 2), T(2), T(3), T(4));
  const Z = { pluck, gulp, chill: ramp(t, T(586), T(6)), candy: pulse(t, T(661), T(3), T(9), T(5)), land: ramp(t, T(544), T(8)) };
  if (!inJungle(id)) return { pos: at(0, -10, 0), mode: "away" as const, flap: 0, stroll: 0, ...Z };
  if (f >= 886) { const u = clamp01((f - 888) / 48); return { pos: at(-1.5 + 3.1 * u, 0, 0.55), mode: "walk" as const, flap, stroll: u, ...Z }; }
  if (f >= 784 || f < 520) return { pos: at(0, -10, 0), mode: "away" as const, flap: 0, stroll: 0, ...Z };
  const p = f >= 690 ? keysCR(f, BIRD_FLY) : keys(f, BIRD_K);
  return { pos: at(p[0], p[1], p[2]), mode: f >= 552 && f < 690 ? ("perch" as const) : ("fly" as const), flap, stroll: 0, ...Z };
};
/** the seeds (shot 7, global time): drop (0..1 a sprinkle of seeds falls from the bird in an arc 738-756), sprout(i) (0..1 chili
 *  plant i pops up on the hills at SPROUT_L(i): 744 + 6 i over 8 frames, a little overshoot via the drawing) */
export const SPROUT_N = 5;
export const seedsAt = (id: number, t: number) => {
  if (!inJungle(id)) return { drop: 0, sprout: (_i: number) => 0 };
  return { drop: pulse(t, T(738), T(3), T(12), T(6)), sprout: (i: number) => ramp(t, T(744 + 6 * i), T(8)) };
};
/** the MOTHER PEPPER (jungle, global time): wink (0..1 she winks at the bird on "wants" 715-728), nod (0..1 a smug slow nod 795-810),
 *  hoist (0 .. 1.04 overshoot .. 1: she hoists the SIGN up out of the bush on "sign" 846-858), tip (0..1 the sign tips down onto
 *  BEAN 934-940 (the BONK at 940), back up 948-958; pivot = the stake base SIGN_L, max angle SIGN_TIP rad toward screen-left) */
export const SIGN_TIP = 0.3;   // (cam) with SIGN_L x 0.1 + SIGN_Y 2.05 the board's bottom edge crosses BEAN's head x (-0.62) at y ~1.50 at the BONK: it lands ON his hair
export const motherAt = (id: number, t: number) => {
  const f = t * FPS;
  if (!inJungle(id)) return { wink: 0, nod: 0, hoist: 0, tip: 0 };
  return {
    wink: pulse(t, T(715), T(3), T(7), T(3)), nod: pulse(t, T(795), T(5), T(5), T(5)), hoist: keys(f, [[846, 0], [856, 1.04], [862, 1]])[0],
    tip: keys(f, [[934, 0], [940, 1], [948, 1], [958, 0]])[0],
  };
};

// ---------------- contract points (local to their place) ----------------
/** THE STREET (local to STREET): BEAN's soles (shots 1, 4, 5: facing +z), his head centre, his OPEN MOUTH (the "AAH" after the
 *  bite) = PORTAL 1's out face: MOUTH_D across (cast draws the open mouth there with fx_port drawMouthFace; fx lays the crisp
 *  MOUTHPORT card over it whenever the portal is near); the THERMOMETER character (cast; base centre on the cobbles, THERMO_H
 *  tall, its "21 C" badge centre READ_L faces +z); the street runs along z (|x| < STREET_HW cobbles; stalls beyond). */
export const BEAN_L: V3 = [0, 0, 0];
export const HEADP_L: V3 = [0, 1.3, 0.035];
export const EYEP_L: V3 = [0.087, 1.311, 0.045];
export const MOUTHP_L: V3 = [0, 1.215, 0.05];
export const MOUTH_D = 0.13;
export const THERMO_L: V3 = [0.56, 0, 0.08];
export const THERMO_H = 1.6;
export const READ_L: V3 = [0.56, 1.08, 0.1];
export const STREET_HW = 2.4;
/** the tumbleweed's path (shot 5): along x at z TUMBLE_Z behind BEAN, x -2.2 -> 2.2, radius ~0.22 */
export const TUMBLE_Z = -2.4;
/** INSIDE THE MOUTH (local to MOUTH; shrunk scale): the giant LIPS GATE (portal 1 inn face: the opening's centre, MGATE_W wide,
 *  facing +z; painted with fx_port drawMouthFace's lips + teeth so BEAN's mouth hands over to it at the dissolve); the tongue's
 *  crown at y 0 running -z from TONGUE_Z0 to the throat at TONGUE_Z1 (|x| < TONGUE_HW; the teeth cliffs beyond, the palate at
 *  PALATE_Y); the HERO ALARM box (base centre, ALARM_BOX_H tall, facing +z), its PADLOCK (centre of the lock body on the box
 *  front, marked "43 C"), its round beacon LAMP (dome centre, ALARMP_D across: portal 2 out face); the field of small alarm boxes
 *  alarmPoint(i) (base centres, i < ALARM_N, near -> far); the BURGLAR's soles at the lock (facing screen-right, kneeling). */
export const MGATE_L: V3 = [0, 1.5, 6.0];
export const MGATE_W = 3.4;
export const TONGUE_Z0 = 5.6, TONGUE_Z1 = -12, TONGUE_HW = 3.2, PALATE_Y = 4.6;
export const ALARM_BOX_L: V3 = [0.3, 0, -0.5];
export const ALARM_BOX_H = 0.78;
export const LOCK_L: V3 = [0.3, 0.42, -0.27];
export const ALARMP_L: V3 = [0.3, 0.98, -0.5];
export const ALARMP_D = 0.3;
export const alarmPoint = (i: number): V3 => {
  const row = Math.floor(i / 3), col = i % 3;
  return [MOUTH[0] - 1.9 + 1.9 * col + 0.5 * (row % 2), MOUTH[1], MOUTH[2] - 2.6 - 2.4 * row];
};
export const BURGLAR_L: V3 = [-0.12, 0, -0.2];
/** BRAIN HQ (local to HQ): the front wall (z HQ_FRONT; room x +-HQ_HW, ceiling HQ_H); the big round ALARM screen (centre,
 *  ALARM_D = the glass diameter, in a beacon bezel drawn with fx_port drawAlarmLamp's ring: portal 2 inn); the "FIRE" box sign
 *  above it (centre); the OFFICER's soles (facing +z); the FIRE button (pedestal base; its red cap top at FIRE_Y: his
 *  screen-right hand slams it); the two wall SIRENS (centres). */
export const HQ_FRONT = -3.0, HQ_HW = 3.6, HQ_H = 5.4;
export const ALARM_L: V3 = [0, 2.6, -2.92];
export const ALARM_D = 1.5;
export const FIRESIGN_L: V3 = [0, 4.05, -2.9];
export const OFFICER_L: V3 = [-0.15, 0, -1.5];
export const FIRE_L: V3 = [0.62, 0, -1.32];
export const FIRE_Y = 1.02;
export const SIREN_L: V3[] = [[-1.5, 4.05, -2.75], [1.5, 4.05, -2.75]];   // (cam) flanking the FIRE sign: inside C3wide, clear of the watermark
/** THE JUNGLE RIDGE (local to JUNGLE): the ridge floor y 0 for z > RIDGE_Z (the valley drops away beyond it to the hills, y down
 *  to ~-12, out to z -90); the hero CHILI BUSH (base centre, BUSH_H tall, ~BUSH_R radius); the MOTHER PEPPER's face centre (on the
 *  bush front, cast); the bird's PERCH (a branch point, sets); the 4 hero peppers by the perch PEPPER_L(i) (props: each vanishes
 *  on PICKS[i]); BEAN's soles (shots 6, 8; facing +z, screen-left of the bush); the SIGN's stake base (props; the board centre at
 *  SIGN_Y, SIGN_W x SIGN_H, facing +z; it rises out of the bush on motherAt.hoist, tips toward screen-left on tip); the sprouting
 *  chili plants on the hills SPROUT_L(i) (props). */
export const RIDGE_Z = -2.6;
export const BUSH_L: V3 = [0.6, 0, -0.9];
export const BUSH_H = 1.75, BUSH_R = 0.95;
export const MOTHER_L: V3 = [0.62, 1.05, -0.32];
export const PERCH_L: V3 = [1.0, 1.5, -0.12];   // (cam) a branch reaching FORWARD out of the bush: the bird + its gulps read in C6bird
export const PEPPER_L = (i: number): V3 => [PERCH_L[0] - 0.18 + 0.12 * i, PERCH_L[1] - 0.12 - 0.05 * (i % 2), PERCH_L[2] + 0.12];
export const BEANJ_L: V3 = [-0.62, 0, 0.4];
/** (cam) BEAN's mark in shot 6 (the bird two-shot: right of the shot-8 mark, so he, the bird on its perch + the gulps share one
 *  readable frame); he is moved to BEANJ_L at BEAN_SWAP, while the camera looks out over the valley (he is off-screen 752-768) */
export const BEANJ6_L: V3 = [0.26, 0, 0.45];   // (qa B7) nearer the perch: BEAN (cropped at the waist), the mother + a BIG bird share C6bird
export const BEAN_SWAP = 760;
export const beanJL = (f: number): V3 => (f < BEAN_SWAP ? BEANJ6_L : BEANJ_L);
export const SIGN_L: V3 = [0.1, 0, -0.1];
export const SIGN_Y = 2.05, SIGN_W = 1.3, SIGN_H = 0.8;
/** (cam) a diagonal row on the NEAR slope under the bird's swoop (y = the slope's height there: sets' groundY passes through them) */
const SPROUT_Y = [-3.94, -4.6, -5.12, -5.89, -7.12];
export const SPROUT_L = (i: number): V3 => [0.2 + 1.5 * i, SPROUT_Y[i], -7.0 - 1.0 * i];   // (qa B13) shifted right: all five in C7valley
/** the shared palettes: BEAN's eye (cast's drawn eye; = nose EYE_PAL), THE CHILI (BEAN's chili, the bush's peppers, the burglar,
 *  the sprouts: one look), the TONGUE (the mouth card + the tongue world), the ALARM (the box, the lamp off/on, the brass lock) */
export const EYE_PAL = { iris: "#b8742a", rim: "#4a2410", fleck: "#f0c060", pupil: "#140c12", sclera: "#fffaf2" };
export const CHILI_PAL = { red: "#e8241e", dark: "#8e0c14", hi: "#ffb0a0", stem: "#4aa83a", stemDk: "#24642a" };
export const TONGUE_PAL = { fill: "#f08a98", shade: "#c85a74", papilla: "#ffb0bc", hi: "#ffe0e6", dark: "#4a1026", tooth: "#fff8ec" };
export const ALARM_PAL = { box: "#e8e2d0", boxDk: "#9a9080", off: "#5ad06a", on: "#ff2a1a", brass: "#d8a83a", glass: "#fff0e0" };

// ---------------- camera (lead / cam owner; FIRST PASS: the cam pass comes after the merge) ----------------
export type Cam = { pos: V3; look: V3; fov: number; roll: number };
/** a camera key: frame, position, look point, fov, roll, vd (log-distance velocity per frame at this key) */
export type CK = { f: number; pos: V3; look: V3; fov: number; roll?: number; vd?: number };
const K = (f: number, pos: V3, look: V3, fov: number, o: { roll?: number; vd?: number } = {}): CK => ({ f, pos, look, fov, ...o });
const at = (o: V3) => (x: number, y: number, z: number): V3 => [o[0] + x, o[1] + y, o[2] + z];
const St = at(STREET), Mo = at(MOUTH), Hq = at(HQ), Ju = at(JUNGLE);
const MOUTHP_W = St(...MOUTHP_L), MGATE_W3 = Mo(...MGATE_L), ALARMP_W = Mo(...ALARMP_L), ALARM_W = Hq(...ALARM_L);
// RULE 2: every move is a glide (CAMS, >= 20 frames) or a PORTAL that LANDS before its key word. Key-word frames:
// chili 0 hot 26 | not 47 little 60 | tongue 98 tiny 111 heat 120 alarms 125 | chili 167 picks 176 lock 187 | brain 228
// screams 237 | FIRE 256 (THE PEAK 255) room 290 temperature 297 | sweat 340 | cry 378 | nose 418 runs 425 | nothing 463 |
// NOW 502 (THE TURN) weird 511 | birds 560 feel 578 all 591 | eat 627 hottest 635 peppers 644 candy 661 | pepper 707 wants
// 717 spread 738 seeds 749 | burn 793 accident 810 | sign 853 | no 893 mammals 900 allowed 911.
export type Path = { k: CK[]; rest: [boolean, boolean] };
// ---- PORTALS: a push INTO a round face that continues, across the dissolve, at a matching round face in the next place (same
// normalised dolly line in each face's own basis: the two faces sit at the SAME screen position + size on every frame of the
// dissolve). "bounce": push in to kMid at the shot boundary, then move from the inn face to kIn: kIn > kMid = a PULL BACK
// (portal 2), kIn < kMid = a DIVE that carries on toward the inn face (portal 1: through BEAN's mouth into the giant lips gate;
// shot 2's CAMS then fly on through the gate over the tongue). (nose / blush QA: no flat single-colour frames: each push stops
// when the face spans ~80-100 % of the frame WIDTH: the lips + teeth + tongue / the lamp's ribs + bulb read at the dissolve)
type Basis = { r: V3; u: V3; n: V3 };
type Face = { id: number; c: V3; w: number; b: Basis };
type Portal = { f0: number; fm: number; f1: number; kMid: number; kIn: number; bounce: boolean; fov: number; u0: V3; dir: V3; out: Face; inn: Face; aim?: boolean; settle?: number };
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
/** an `aim` portal turns its view axis onto the face centre as it closes in (the same k-curve on both faces, so the dissolve
 *  still matches): the face is CENTRED + fills the frame at the dissolve */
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
/** an EXPONENTIAL dolly (constant zoom rate): accelerate INTO the face, then (bounce) move to kIn from the inn face */
const portalK = (Q: Portal, f: number) => {
  if (!Q.bounce) return Math.pow(Q.kMid, Math.pow(clamp01((f - Q.f0) / (Q.f1 - Q.f0)), 3.2));
  if (Q.settle !== undefined) {
    // (qa) a SETTLING bounce (portal 2): the push arrives (the face ~100 % of the frame width) BEFORE the dissolve, creeps through
    // it on both sides (a clean lamp -> screen hand-over, nothing else in frame), then the pull-back runs from `settle` to f1
    const CR = 0.06;
    if (f <= Q.fm) { const u = clamp01((f - Q.f0) / (Q.fm - Q.f0)); return Math.pow(Q.kMid, (1 - CR) * glide(u / 0.75) + CR * u); }
    const v = clamp01((f - Q.fm) / (Q.f1 - Q.fm)), v0 = (Q.settle - Q.fm) / (Q.f1 - Q.fm);
    // the pull-back leaves briskly (a Hermite with a start slope: no dawdling close over the officer) and lands at rest
    const x = clamp01((v - v0) / (1 - v0)), e = x * x * (3 - 2 * x) + 1.4 * (x * x * x - 2 * x * x + x);
    return Q.kMid * Math.pow(Q.kIn / Q.kMid, CR * v + (1 - CR) * e);
  }
  if (f <= Q.fm) { const u = clamp01((f - Q.f0) / (Q.fm - Q.f0)); return Math.pow(Q.kMid, u * u); }
  const v = clamp01((f - Q.fm) / (Q.f1 - Q.fm)); return Q.kMid * Math.pow(Q.kIn / Q.kMid, 1 - Math.pow(1 - v, 3));
};
/** a bounce portal whose inn move lands EXACTLY on the camera position `land` (on the inn face's dolly line) */
const bounceTo = (f0: number, fm: number, f1: number, kMid: number, rest: CK, out: Face, innId: number, innC: V3, innW: number, land: V3): Portal => {
  const P = mkPortal(f0, fm, f1, kMid, 1, true, rest, out, { id: innId, c: innC, w: innW, b: facing(innC, land) });
  return { ...P, kIn: len(sub(land, innC)) / (len(P.u0) * innW) };
};
/** the camera at the end of a portal's inn move (the inn shot's first CAMS key) */
const landed = (Q: Portal, f: number): CK => { const c = portalPose(Q, "inn", Q.kIn, f); return K(f, c.pos, c.look, c.fov); };
// ---- shot 1: the hook (BEAN + the chili + the WHOLE thermometer, his arms in; the cobbles under the caption) -> in on his face ----
const C1hook = (f: number, d = 0) => K(f, St(0.2, 1.12, 3.45 - 0.15 * d), St(0.2, 0.86, 0), 44);
const C1face = (f: number) => K(f, [MOUTHP_W[0] + 0.02, MOUTHP_W[1] + 0.06, MOUTHP_W[2] + 1.5], [MOUTHP_W[0], MOUTHP_W[1] - 0.02, MOUTHP_W[2]], 40);   // PORTAL 1's rest pose
// ---- shot 2: inside the mouth (the dive lands 2.4 m in front of the lips gate, then flies on through it over the tongue) ----
const C2LAND_POS = Mo(0, 1.55, MGATE_L[2] + 2.4);
const PORTAL1: Portal = { ...bounceTo(80, SHOTS[1].a, 106, 0.22, C1face(80), { id: 1, c: MOUTHP_W, w: MOUTH_D, b: facing(MOUTHP_W, C1face(80).pos) }, 2, MGATE_W3, MGATE_W, C2LAND_POS), aim: true };
const C2alarms = (f: number, d = 0) => K(f, Mo(0.5, 0.95, 1.9 - 0.1 * d), Mo(0.18, 0.5, -0.8), 46);   // the hero box + the alarm field behind
// (cam) wider + left: the burglar (from ~160) + the box + its lamp + the "43 C" lock all in, the tongue under the caption
const C2lock = (f: number, d = 0) => K(f, Mo(-0.1, 0.72, 2.2 - 0.08 * d), Mo(0.02, 0.5, -0.4), 44);
// (cam) THE DIVE never stalls: the portal's inn move hands over at the end of the dissolve (98: the camera ~3 m out from the
// lips gate, ~0.27 m/frame) to a flight that carries the same speed through the gate (110) and settles over the tongue (128)
const DIVE_F = 98;
const DIVE0 = portalPose(PORTAL1, "inn", portalK(PORTAL1, DIVE_F), DIVE_F);
const DIVE: Path = { k: [DIVE0, K(111, Mo(0.12, 1.3, MGATE_L[2] - 0.6), Mo(0.18, 0.75, -2.0), 44), C2alarms(128)], rest: [false, true] };
// ---- shot 3: Brain HQ (the pull-back out of the ALARM screen rises over the officer + lands on the wide: the screen, the FIRE
// sign + both sirens (clear of the watermark), the officer whole, the FIRE button) ----
const C3LAND_POS = Hq(0.0, 3.0, 4.35);
const C3_LOOK = Hq(0.0, 2.22, -2.9), C3_FOV = 50;
// (qa) kMid 0.34 -> 0.215 + a settling curve: the lamp spans ~100 % of the width from 207 (aimed: centred), ~110 % at 214; the
// HQ side holds on the screen + bezel to 220 (the officer below the frame), then pulls back + tilts onto the wide (220-232)
const PORTAL2: Portal = { ...bounceTo(196, SHOTS[2].a, 232, 0.215, C2lock(196, 1), { id: 2, c: ALARMP_W, w: ALARMP_D, b: facing(ALARMP_W, C2lock(196, 1).pos) }, 3, ALARM_W, ALARM_D, C3LAND_POS), aim: true, settle: 219 };
const C3wide = (f: number, d = 0) => K(f, [C3LAND_POS[0], C3LAND_POS[1] - 0.06 * d, C3LAND_POS[2] - 0.3 * d], C3_LOOK, C3_FOV);
// (qa) the SCREAM + SLAM push (232-252): the officer ~45 % of the frame height, the FIRE button, the screen + the sign still in
const C3push = (f: number) => K(f, Hq(0.08, 2.2, 2.6), Hq(0.08, 2.46, -2.0), C3_FOV);   // (the sign's top below the watermark band; his shins under the caption)
// ---- shot 4: THE PEAK (the street, hard cut): the meme head + the flamethrower (screen-left) + the WHOLE thermometer (screen-right) ----
// (qa) knees up (the meme head + the inferno + the thermometer's badge + bulb face) and a slow 79-frame PUSH-IN (the hold breathes)
const C4meme = (f: number, d = 0) => K(f, St(0.12, 1.12, 3.0 - 0.42 * d), St(0.12, 1.03, 0), 46);
// ---- shot 5: the reactions (the street, hard cut): BEAN + the whole thermometer, the cobbles under the caption ----
const C5bean = (f: number, d = 0) => K(f, St(0.2, 1.14, 3.45 - 0.06 * d), St(0.2, 0.88, 0), 44);
const C5two = (f: number, d = 0) => K(f, St(0.24, 1.12, 3.75 - 0.08 * d), St(0.24, 0.84, 0), 46);   // + the tumbleweed's street behind
// ---- shots 6-8: the jungle ridge: ONE camera timeline for all three (the seamless boundaries 695 + 784 cannot jump) ----
const C6wide = (f: number, d = 0) => K(f, Ju(0.25, 1.32 - 0.03 * d, 4.6 - 0.7 * d), Ju(0.35, 0.95, -0.6), 46);   // (qa C21) a 0.7 m push   // BEAN + the whole bush + the valley
// (qa B7) closer: BEAN cropped at the waist (screen-left), the mother pepper mid-frame, the BIG bird on its perch (~20 % of the height)
const C6bird = (f: number, d = 0) => K(f, Ju(0.55, 1.38, 2.9 - 0.08 * d), Ju(0.62, 1.18, -0.4), 46);
// (qa B5) "Because the pepper WANTS birds to...": up onto the mother pepper + the bird hovering above the bush (the wink lands ON it)
const C6up = (f: number, d = 0) => K(f, Ju(0.6, 1.7, 3.3 - 0.08 * d), Ju(0.82, 1.6, -0.4), 46);
// (qa B6/B12/B13) out over the lip, lower + nearer: the bird + its seeds big, all five sprouts, the hazy hills + sky above
export const C7_EYE: V3 = [-0.6, 1.6, -2.3];
const C7valley = (f: number, d = 0) => K(f, Ju(C7_EYE[0] + 0.05 * d, C7_EYE[1] - 0.05 * d, C7_EYE[2] - 0.2 * d), Ju(2.0, -1.4, -9.0), 62);
const C8sign = (f: number, d = 0) => K(f, Ju(-0.22, 1.4, 4.75 - 0.12 * d), Ju(-0.2, 1.3, -0.1), 46);   // (cam) left: the tipped board + BEAN backing away stay in    // the WHOLE sign (+ icon) + BEAN + the mother pepper + the stroll
const JCAMS: CK[] = [C6wide(499), C6wide(538, 1), C6bird(560), C6bird(692, 1), C6up(714), C6up(728, 1), C7valley(752), C7valley(768, 1), C8sign(808), C8sign(960, 1)];
// the crane (728-752) + the return (768-808) are RIDEs: Hermite flights on position + look (never swung round a look point, so
// they rise OVER the bush and come back down in front of it)
const JRIDE: Path[] = [
  { k: [C6up(728, 1), K(740, Ju(0.3, 2.9, 0.6), Ju(1.1, 0.6, -5.5), 54), C7valley(752)], rest: [true, true] },
  // (qa B12) the return rises up + LEFT of the bush (never through its lobes) and looks FORWARD (never down on its stems)
  { k: [C7valley(768, 1), K(788, Ju(-0.5, 3.0, 2.0), Ju(0.2, 1.0, -6), 52), C8sign(808)], rest: [true, true] },
];
export const CAMS: Record<number, CK[]> = {
  1: [C1hook(0), C1hook(58, 1), C1face(80)],
  2: [C2alarms(128), C2alarms(134, 0.2), C2lock(158), C2lock(196, 1)],   // (qa) the glide to C2lock 134-158: the burglar tiptoes in ON screen
  3: [K(232, landed(PORTAL2, 232).pos, C3_LOOK, C3_FOV), C3push(252)],
  4: [C4meme(255), C4meme(334, 1)],
  5: [C5bean(334), C5bean(438, 1), C5two(458), C5two(497, 1)],
  6: JCAMS, 7: JCAMS, 8: JCAMS,
};
/** per shot: RIDEs (continuous flights through several keys; used inside [first key, last key]) */
export const RIDE: Record<number, Path[]> = { 2: [DIVE], 6: JRIDE, 7: JRIDE, 8: JRIDE };
/** the portal pushes (used from their f0 / through the inn move) */
const PORTALS: Portal[] = [PORTAL1, PORTAL2];
/** camera shakes: [frame, amplitude] */
const KICKS: [number, number][] = [[BEAT.lock, 0.004], [241, 0.008], [BEAT.cut, 0.02], [BEAT.bonk, 0.01]];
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
  const R = Q === DIVE ? undefined : PORTALS.find((r) => (r.out.id === id && f > r.f0) || (r.inn.id === id && f < r.f1));
  const c: Cam = R ? (({ pos, look, fov }) => ({ pos, look, fov, roll: 0 }))(portalPose(R, R.out.id === id ? "out" : "inn", portalK(R, f), f)) : Q ? pathAt(Q, f) : camKey(CAMS[id], f);
  if (R === PORTAL2 && id === 3) {
    // once the dissolve is over, the pull-back turns from the ALARM screen onto the wide framing (done by 231, lands 232)
    const w = glide((f - 222) / 10);   // (qa) the tilt down onto the wide comes late (the officer rises into frame from below, small)
    c.look = mix3(c.look, C3_LOOK, w); c.fov += (C3_FOV - c.fov) * w;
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
/** the portal faces (fx: the crisp MOUTHPORT card is on from portal 1's f0 - 8 through its dissolve; body: the hero lamp is
 *  crisp from portal 2's f0 - 8; the HQ ALARM screen shows the lamp picture through portal 2's dissolve) */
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
void mix3; void C3wide;
