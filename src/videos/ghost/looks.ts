// "Ghost Colours" per-look light rigs (OWNER: agent a, sets + looks). RULE 3: a low sun, long shadows, blue shade, haze; the light CHANGES
// when the story turns, with a VISIBLE cause. Sun azimuths are CAMERA-RELATIVE (bridge/lights.ts): 0 = ahead (backlight), +90 = screen
// right, 180 = behind the camera; world.ts freezes the sun per shot from the shot's mean view direction (SUN_FROM: 8 + 2 use shot 1's view,
// 4 uses 3's, 6 uses 5's). Every sun is PINNED TO A WORLD BEARING and its camera-relative az is SOLVED from the owner shot's mean view.
// Skies: 5 stops c[i] at elevation e[i] deg, ON-SCREEN colours. lit / shade / lift are linear multipliers for the world two-tone
// (bridge/shade.ts TONE); charTint / sideTint / charShade tint the character cards (CHAR).
//
// The colour arc (LEAD FIRST PASS: tune all six to RULE 3):
//   "gold"   THE GARDEN (1 hook + THE STARE, 8 follow): the twonose golden garden. **THE STARE PORTRAIT is the most important frame of the
//            short: it gets INVERTED, so it must be SATURATED and clean: a warm, smooth gold sky (inverts to a rich blue), BEAN's red + cream
//            stripes, peach skin, brown hair bright and clear (no murky shade on his face: the inverse of murk is milky grey).** FOLLOW =
//            exactly the hook's look (the loop).
//   "eye"    THE SENSOR ROOM (3, 4 until 860): a low warm sun slanting in under the half-lowered eyelid shutter of the round pupil window
//            (bearing EYE_SUN_BEARING = out through the window, el EYE_SUN_EL): long window shadows toward the camera, blue shade, a warm haze.
//   "flood"  THE TURN (4, ramp 860-878): the shutter is UP: the full golden sunbeam floods the room (lit way up, warmer, the shade lifted).
//   "den"    THE DEN at dusk (5): a warm table-lamp key (from the lamp side), the phone's cool white glow (lightfx), blue dusk shade.
//   "meme"   THE MEME (6, the den): the den light + a cool ghostly fill on BEAN (his translucency reads), punchy.
//   "studio" THE STUDIO (7): a low warm sun through the round window + the hanging lamp, blue shade in the corners.
// SUN GROUPS (equal az inside each, so ramps + shared suns never swing a shadow): garden (gold), eye (eye + flood), den (den + meme), studio.
import { LIGHTS, LightPreset } from "../bridge/lights";
import { Look, SHOTS, V3, camAt, SUN_BEARING as SB, SUN_EL_GOLD, EYE_SUN_BEARING, EYE_SUN_EL } from "./story";
type C3 = [number, number, number];
export type LookDef = {
  light: LightPreset; sky: { c: string[]; e: number[] }; fog: [string, number, number]; sat: number; bounce: C3;
  sunAz: number; sunEl: number; sunDisc: boolean; near: number; shadowMin: number;
  /** character-card gain (bridge/cardshade CARD_K.uGain): 1.03 by default */
  cardGain: number;
};
const goldP = LIGHTS.golden;
const mk = (base: LightPreset, o: Partial<LightPreset>): LightPreset => ({ ...base, ...o });

// ---- skies (on-screen colours, elevation stops in degrees) ----
// (the stare portrait's sky: a WARM, smooth gold -> peach gradient behind his head; its upper stops stay warm too, so the inverted sky is blue)
const goldSky = { c: ["#ffcc7a", "#ffbe70", "#ffae6a", "#ff9c6c", "#f08876"], e: [0, 3.5, 10, 24, 55] };
const eyeSky = { c: ["#ffc878", "#ffb07a", "#f8a8a0", "#a8a8e0", "#6a80d0"], e: [0, 3.5, 10, 24, 55] };
const floodSky = { c: ["#ffe0a0", "#ffd08a", "#ffc890", "#f0c0b0", "#c8c0e0"], e: [0, 3.5, 10, 24, 55] };
const denSky = { c: ["#ff9868", "#e87e90", "#9a7cc8", "#4e5aac", "#283476"], e: [0, 3.5, 10, 24, 55] };
const studioSky = { c: ["#ffc878", "#ffb07a", "#f8a8a0", "#a8a8e0", "#6a80d0"], e: [0, 3.5, 10, 24, 55] };

// ---- the suns: pinned to WORLD bearings ----
export type SunKey = "garden" | "eye" | "den" | "studio";
/** WORLD sun bearings per sun group (deg, atan2(z, x) of the horizontal vector TOWARD the sun) + elevations (deg). 270 = -z, 90 = +z. */
export const SUN_BEARING: Record<SunKey, number> = { garden: SB, eye: EYE_SUN_BEARING, den: 20, studio: 284 };
// (eye / studio: the LIGHT's elevation is 22-24 deg so the low sun through the back-wall window lands as a long pool on the floor toward the
// camera; the sun DISC painted in the eye's window view stays low (EYE_SUN_EL) - a cartoon cheat nobody can measure)
export const SUN_EL: Record<SunKey, number> = { garden: SUN_EL_GOLD, eye: 22, den: 25, studio: 50 };
void EYE_SUN_EL;
/** unit WORLD direction the light TRAVELS in (from the sun into the scene) for a sun group */
export const sunTravel = (key: SunKey): V3 => {
  const b = (SUN_BEARING[key] * Math.PI) / 180, e = (SUN_EL[key] * Math.PI) / 180;
  return [-Math.cos(b) * Math.cos(e), -Math.sin(e), -Math.sin(b) * Math.cos(e)];
};
const KEY_OF: Record<Look, SunKey> = { gold: "garden", eye: "eye", flood: "eye", den: "den", meme: "den", studio: "studio" };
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
const sunOf = (id: number, key: SunKey) => ({ az: azFor(id, SUN_BEARING[key]), el: SUN_EL[key] });

// ---- light presets ----
const SUN_G = sunOf(1, "garden"), SUN_E = sunOf(3, "eye"), SUN_D = sunOf(5, "den"), SUN_S = sunOf(7, "studio");
// THE GOLDEN GARDEN (twonose gold): a low warm sun, long shadows, blue shade; faces warm + clean (THE STARE: bright + saturated)
const gold = mk(goldP, { ...SUN_G, lit: [2.15, 1.68, 1.12], shade: [0.6, 0.62, 0.95], lift: [0.07, 0.07, 0.12], term: 0.06, lambert: 0.35, sideK: 0.86,
  charTint: [1.0, 0.98, 0.95], sideTint: [0.86, 0.9, 1.08], charShade: 0.9, charGrad: 0.05, sunCol: "#ffc070", sunI: 4.2, sky: "#a8b8f0", ground: "#5a6a4a", hemiI: 0.8,
  fog: "#f6caa8", actorShadow: true, bias: -0.0005, normalBias: 0.025 });
// THE SENSOR ROOM: the low sun under the eyelid shutter (backlight through the window), long shadows toward the camera, blue shade
const eye = mk(gold, { ...SUN_E, lit: [2.0, 1.55, 1.05], shade: [0.55, 0.57, 0.95], sunCol: "#ffb860", sunI: 3.8, fog: "#e0b0a0", ground: "#6a4a3a" });
// THE TURN: the flood (the shutter up): lit way up + warmer, the shade lifted gold
const flood = mk(eye, { lit: [2.6, 2.05, 1.35], shade: [0.85, 0.78, 0.9], lift: [0.12, 0.1, 0.08], sunCol: "#ffd080", sunI: 5.2, hemiI: 1.0, fog: "#ffd8a0" });
// THE DEN at dusk: the lamp key, blue shade
const den = mk(gold, { ...SUN_D, lit: [1.75, 1.4, 1.05], shade: [0.46, 0.48, 0.88], lift: [0.07, 0.07, 0.13], term: 0.12, sunCol: "#ffcc88", sunI: 2.4, hemiI: 0.95,
  sky: "#8a90d8", ground: "#4a3a4a", fog: "#3a4a7a" });
// THE MEME: the den + a cool ghostly fill
const meme = mk(den, { lit: [1.7, 1.5, 1.3], shade: [0.55, 0.62, 0.98], charTint: [0.96, 1.0, 1.06], sunI: 2.6, hemiI: 1.05 });
// THE STUDIO: a low warm sun through the round window + the lamp
const studio = mk(gold, { ...SUN_S, lit: [2.0, 1.58, 1.1], shade: [0.56, 0.58, 0.95], sunCol: "#ffbc70", sunI: 3.6, fog: "#e8c0a8", ground: "#6a4a3a" });
const L = (P: LightPreset, sky: LookDef["sky"], sat: number, near: number, far: number, bounce: C3, sunDisc = false, shadowMin = 8, cardGain = 1.03): LookDef =>
  ({ light: P, sky, fog: [P.fog, near, far], sat, bounce, sunAz: P.az, sunEl: P.el, sunDisc, near: 0.03, shadowMin, cardGain });
// sunDisc: OFF in the garden (it must NEVER sit behind THE STARE portrait; the garden's sun is felt, not seen) and in every interior.
export const LOOKS: Record<Look, LookDef> = {
  gold: L(gold, goldSky, 1.1, 50, 900, [0.2, 0.13, 0.07], false),
  eye: L(eye, eyeSky, 1.06, 18, 120, [0.16, 0.1, 0.07], false, 6),
  flood: L(flood, floodSky, 1.06, 18, 120, [0.24, 0.16, 0.08], false, 6),
  den: L(den, denSky, 1.04, 18, 90, [0.12, 0.09, 0.07], false, 6),
  meme: L(meme, denSky, 1.08, 18, 90, [0.1, 0.1, 0.12], false, 6),
  studio: L(studio, studioSky, 1.06, 18, 90, [0.18, 0.12, 0.07], false, 6),
};
