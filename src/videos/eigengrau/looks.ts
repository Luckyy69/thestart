// "Own Grey" per-look light rigs (OWNER: agent a, sets + looks). RULE 3: a low sun, long shadows, blue shade, haze; the light CHANGES when
// the story turns, with a VISIBLE cause. Sun azimuths are CAMERA-RELATIVE (bridge/lights.ts): 0 = ahead (backlight), +90 = screen right,
// 180 = behind the camera; world.ts freezes the sun per shot from the shot's mean view direction (SUN_FROM shares a sun between shots:
// EVERY bedroom shot uses shot 5's view). Every sun is PINNED TO A WORLD BEARING (SUN_BEARING / SUN_EL) and its camera-relative az is
// SOLVED from the owner shot's mean view, so the light stays locked whatever the cameras do. Skies: 5 stops c[i] at elevation e[i] deg,
// ON-SCREEN colours (world.ts pre-inverts the tone map). lit / shade / lift are linear multipliers for the world two-tone (bridge/shade.ts
// TONE); charTint / sideTint / charShade tint the character cards (CHAR). lightfx reads sunTravel(key).
//
// The colour arc: "dusk" (THE BEDROOM, blackout curtains SHUT: cool dim BLUE shade, one thin gold slit between the curtains, ONE low warm
// bedside LAMP pooling amber on the wall + BEAN's rim: frame 0 must read BIG + BOLD, BEAN's face + palms clean and warm-rimmed, never
// murky) -> HARD CUT "lids" (THE EYELID VIEW: a soft fuzzy charcoal GREY, a warm pink glow through the lid rims; NOT black) -> HARD CUT
// "retina" (INSIDE THE EYE: a dark violet-blue stadium lit by a LOW warm glow through the pupil gate behind the camera: long shadows of
// the light catchers running away from the lens, blue shade, a faint grey haze: dim but NEVER black) -> the ride -> "hq" (BRAIN HQ: a warm
// low lamp light, cosy, blue shade in the corners) -> HARD CUT "dusk" (THE TURN, still camera) -> **747-763 "sun": BEAN yanks the
// blackout curtains open: the LOW GOLDEN SUN BLASTS IN (a hot window-shaped shaft across the floor onto BEAN + the stand, long shadows,
// contrast UP, the shade stays blue)** -> "sun" (THE SHIRT: the tee in the beam must stay TRUE BLACK: keep its toe dark) -> HARD CUT "meme"
// (THE PEAK: the beam, punchier + saturated, a hot backlight rim; cards near-neutral) -> HARD CUT "dusk" (FOLLOW + THE LOOP: EXACTLY the
// hook's look: 1167 -> 0).
// SUN GROUPS (equal az/el inside each, so ramps + shared suns never move a shadow):
//   room : dusk + sun + meme (shots 1, 3, 5-8; SUN_FROM all -> 5). Low (14 deg) beyond the window on the back wall screen-left (bearing
//          ~235): the shaft travels toward +x +z, across the floor onto BEAN_L + the stand. In "dusk" the shut curtains block it (the
//          world shadow map: the curtains cast shadows) and the rig is cool + dim; the ramp warms it as the curtains open.
//   lids : lids (2): soft, from the front, near-flat.
//   eye  : retina + hq (4): low (8 deg) from BEHIND the camera through the pupil gate (bearing ~85): the rods' long shadows run -z.
// NO hard shadow edge may cross a face (world.ts: character cards receive no sun shadows).
// LEAD PLACEHOLDER: first-pass values (swallow's tuned rigs re-mapped); agent a tunes all six against RULE 3.
import { LIGHTS, LightPreset } from "../bridge/lights";
import { Look, SHOTS, V3, camAt } from "./story";
type C3 = [number, number, number];
export type LookDef = {
  light: LightPreset; sky: { c: string[]; e: number[] }; fog: [string, number, number]; sat: number; bounce: C3;
  sunAz: number; sunEl: number; sunDisc: boolean; near: number; shadowMin: number;
  /** character-card gain (bridge/cardshade CARD_K.uGain; the card tint is luminance-normalised, so THIS is what darkens
   *  the cast): 1.03 by default */
  cardGain: number;
};
const gold = LIGHTS.golden;
const mk = (base: LightPreset, o: Partial<LightPreset>): LightPreset => ({ ...base, ...o });

// ---- skies (on-screen colours, elevation stops in degrees; the bedroom only sees sky through the window) ----
const duskSky = { c: ["#e0a888", "#b08aa8", "#6a6aa8", "#3a4a8a", "#23305e"], e: [0, 3, 9, 22, 50] };
const lidsSky = { c: ["#4a4450", "#48444e", "#46424e", "#44404c", "#423e4a"], e: [0, 3, 9, 22, 50] };
const retinaSky = { c: ["#3a3458", "#2e2a50", "#262448", "#1e1e40", "#181838"], e: [0, 3, 9, 22, 50] };
const hqSky = { c: ["#5a3c5e", "#4c3458", "#3c2e52", "#2e2848", "#221e40"], e: [0, 3, 9, 22, 50] };   // the brain's dark plum night round the lit room
const sunSky = { c: ["#ffc070", "#ffa878", "#f0a0a8", "#9aa0e0", "#6a78d0"], e: [0, 3, 9, 22, 50] };
const memeSky = { c: ["#ffd890", "#ffc088", "#f8b0a0", "#98b8f0", "#5a8ae0"], e: [0, 3, 9, 22, 50] };

// ---- the suns: pinned to WORLD bearings ----
export type SunKey = "room" | "lids" | "eye";
/** WORLD sun bearings per sun group (deg, atan2(z, x) of the horizontal vector TOWARD the sun) + elevations (deg). 270 = -z (beyond the
 *  bedroom window wall), 180 = -x, 90 = +z (the cameras' side), 0 = +x. */
// room: bearing 251 / el 18 sends the window's beam (WINDOW_L) over BEAN_L + the stand's GREY swatch and lands a window-shaped patch on
// the floor from BEAN's heels toward the lens (his card's long shadow runs through it). The held-up tee's lower half is in the beam
// (above ~1.2 m it is in the wall's shadow: props should let the tee ignore the sun's shadow map, like the cards, so its sheen reads).
export const SUN_BEARING: Record<SunKey, number> = { room: 251, lids: 90, eye: 85 };
export const SUN_EL: Record<SunKey, number> = { room: 24, lids: 30, eye: 8 };
/** unit WORLD direction the light TRAVELS in (from the sun into the scene) for a sun group */
export const sunTravel = (key: SunKey): V3 => {
  const b = (SUN_BEARING[key] * Math.PI) / 180, e = (SUN_EL[key] * Math.PI) / 180;
  return [-Math.cos(b) * Math.cos(e), -Math.sin(e), -Math.sin(b) * Math.cos(e)];
};
const KEY_OF: Record<Look, SunKey> = { dusk: "room", sun: "room", meme: "room", lids: "lids", retina: "eye", hq: "eye" };
/** the sun group of a shot (by its look) */
export const sunKeyOf = (id: number): SunKey => KEY_OF[SHOTS[id - 1].look];
/** the camera-relative az that puts shot id's frozen sun on a world bearing (same sampling as world.ts shotSun) */
const azFor = (id: number, bearing: number) => {
  const s = SHOTS[id - 1];
  let fx = 0, fz = 0;
  for (let f = s.a; f < s.b; f += 3) { const c = camAt(id, f), x = c.look[0] - c.pos[0], z = c.look[2] - c.pos[2], n = Math.hypot(x, z) || 1; fx += x / n; fz += z / n; }
  let az = bearing - (Math.atan2(fz, fx) * 180) / Math.PI;
  while (az > 180) az -= 360;
  while (az <= -180) az += 360;
  return Math.round(az * 10) / 10;
};
/** solved from the OWNER shot of each group (SUN_FROM) */
const sunOf = (id: number, key: SunKey) => ({ az: azFor(id, SUN_BEARING[key]), el: SUN_EL[key] });

// ---- light presets ----
const SUN_ROOM = sunOf(5, "room"), SUN_LIDS = sunOf(2, "lids"), SUN_EYE = sunOf(4, "eye");
// THE BEDROOM AT DUSK (curtains shut): cool, dim, blue; faces stay readable + warm-rimmed by the lamp (never grey: cards keep their gain)
// (lit = ONLY the hairline gold slit between the shut curtains: everything else is in the room's shade = calm dusk blue)
const dusk = mk(gold, { ...SUN_ROOM, lit: [1.7, 1.18, 0.62], shade: [0.2, 0.245, 0.54], lift: [0.025, 0.035, 0.085], term: 0.08, lambert: 0.3, sideK: 0.86,
  charTint: [0.98, 0.97, 1.02], sideTint: [0.86, 0.9, 1.08], charShade: 0.9, charGrad: 0.05, sunCol: "#ffc080", sunI: 1.2, sky: "#7a88c8", ground: "#4a4a6a", hemiI: 0.95,
  fog: "#7a80b0", actorShadow: true, bias: -0.0005, normalBias: 0.025 });
// THE TURN -> the sunny bedroom: the low sun POURS in: hotter, more contrast (the shade stays blue)
// THE TWIST'S PIXELS: lift (an UNSCALED add in the shade) stays tiny in sun + meme, so the black tee keeps ~zero light in its shadowed
// folds and renders TRULY darker than the GREY swatch (albedo eigen x lit) and the lids' fuzz (self-lit eigen grey).
const sun = mk(dusk, { lit: [2.5, 1.76, 1.06], shade: [0.44, 0.45, 0.76], lift: [0.01, 0.01, 0.018], term: 0.06, sunCol: "#ffc070", sunI: 4.8, hemiI: 0.75,
  charTint: [1.0, 0.98, 0.95], sideTint: [0.86, 0.88, 1.08], charShade: 0.9, charGrad: 0.05, sky: "#c8c0e0", ground: "#6a5a4a", fog: "#f0c098" });
// THE PEAK: the beam, punchier + more saturated; the cards near-neutral (the drawing carries the comedy)
const meme = mk(sun, { lit: [2.4, 1.74, 1.1], shade: [0.58, 0.56, 0.86], lift: [0.012, 0.012, 0.02], term: 0.05,
  charTint: [1.0, 0.99, 0.98], sideTint: [0.94, 0.95, 1.02], charShade: 0.92, charGrad: 0.03, sunI: 4.6, hemiI: 0.85 });
// THE EYELID VIEW: soft, near-flat, a faint warm-pink bounce (the lids); the fuzz is self-lit (sets)
const lids = mk(dusk, { ...SUN_LIDS, lit: [1.0, 0.96, 0.98], shade: [0.62, 0.6, 0.7], lift: [0.08, 0.07, 0.08], sunCol: "#ffd8d0", sunI: 1.0, hemiI: 1.0,
  sky: "#8a8494", ground: "#5a5060", fog: "#4a4652", actorShadow: false });
// INSIDE THE EYE: a dark violet-blue stadium, a LOW warm glow from behind the camera (the pupil gate): long rod shadows, blue shade
const retina = mk(dusk, { ...SUN_EYE, lit: [1.75, 1.3, 0.9], shade: [0.34, 0.34, 0.68], lift: [0.05, 0.05, 0.11], term: 0.08, sunCol: "#ffc890", sunI: 2.6, hemiI: 0.7,
  sky: "#4a4a88", ground: "#2a2a48", fog: "#3e3a66" });
// BRAIN HQ: a warm cosy lamp-lit control room, blue shade in the corners
const hq = mk(retina, { lit: [2.0, 1.6, 1.15], shade: [0.5, 0.5, 0.82], lift: [0.06, 0.06, 0.1], sunCol: "#ffd8a0", sunI: 3.6, hemiI: 0.85, sky: "#b8b0d8", ground: "#6a4a4a", fog: "#4a3452" });
const L = (P: LightPreset, sky: LookDef["sky"], sat: number, near: number, far: number, bounce: C3, sunDisc = false, shadowMin = 8, cardGain = 1.03): LookDef =>
  ({ light: P, sky, fog: [P.fog, near, far], sat, bounce, sunAz: P.az, sunEl: P.el, sunDisc, near: 0.03, shadowMin, cardGain });
// fog = a distance haze that only starts past each set's depth, so faces + text stay clean (the visible haze is lightfx).
export const LOOKS: Record<Look, LookDef> = {
  dusk: L(dusk, duskSky, 1.0, 18, 90, [0.06, 0.06, 0.1]),
  lids: L(lids, lidsSky, 0.9, 18, 90, [0.06, 0.05, 0.06]),
  retina: L(retina, retinaSky, 1.04, 8, 48, [0.06, 0.05, 0.1]),      // the stands fade into violet haze
  hq: L(hq, hqSky, 1.08, 14, 70, [0.14, 0.09, 0.07]),
  sun: L(sun, sunSky, 1.1, 18, 90, [0.16, 0.1, 0.06]),
  meme: L(meme, memeSky, 1.16, 18, 90, [0.14, 0.1, 0.07]),
};
