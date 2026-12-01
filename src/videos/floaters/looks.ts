// "Jelly Ghosts" per-look light rigs (OWNER: agent a, sets + looks). RULE 3: a low sun, long shadows, blue shade, haze; the
// light CHANGES when the story turns. Sun azimuths are CAMERA-RELATIVE (bridge/lights.ts): 0 = ahead (backlight), +90 = screen
// right, 180 = behind the camera; world.ts freezes the sun per shot from the shot's mean view direction (SUN_FROM shares a sun
// between shots). Every sun is PINNED TO A WORLD BEARING (SUN_BEARING / SUN_EL) and its camera-relative az is SOLVED from the
// owner shot's mean view, so the light stays locked whatever the cameras do. Skies: 5 stops c[i] at elevation e[i] deg,
// ON-SCREEN colours (world.ts pre-inverts the tone map). lit / shade / lift are linear multipliers for the world two-tone
// (bridge/shade.ts TONE); charTint / sideTint / charShade tint the character cards (CHAR). lightfx reads sunTravel(key).
//
// FIRST PASS (lead, from yawn: tune them all). The colour arc: "golden" the golden-hour HILLSIDE (a honey low sun from the
// front-left, long shadows raking back-right toward the valley, a clear blue shade, warm haze over the valley) -> "jelly"
// INSIDE the eye (the amber light pouring in through the pupil, a warm glowing gel, plum-blue shade in the dome) -> back to
// "golden" -> THE TURN (657, under the iris wipe) "noon": the same hillside at CLEAR BLUE NOON (a crisp high white sun, a deep
// saturated blue sky, short sharp shadows, cool clean shade: a different world at once) -> "eyenoon" (the eye again, cool blue
// light through the pupil) -> HARD CUT "peak": the pop-art MEME light (838) -> "noon" (872-896).
// SUN GROUPS (equal az/el inside each, so ramps + shared suns never move a shadow):
//   gold: golden (shots 1, 3; SUN_FROM 3:1). Low (12 deg) from the front-left: a golden 3/4 key on the faces (they face +z),
//         long shadows back-right. NO hard shadow edge may cross a face (world.ts: BEAN + grandpa cards receive no shadows).
//   noon: noon = peak (shots 4, 6; SUN_FROM 6:4). High (52 deg), from behind the camera-left: the sky ahead stays deep blue.
//   eye : jelly = eyenoon (shots 2, 5; SUN_FROM 5:2). The light travels -z: in through the pupil toward the retina.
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

// ---- skies (on-screen colours, elevation stops in degrees) ----
const goldSky = { c: ["#ffd08a", "#ffbc80", "#f2b0a0", "#9ab4e0", "#5a86d0"], e: [0, 3, 9, 22, 50] };
const noonSky = { c: ["#cfe8ff", "#9cd0ff", "#5aaaf4", "#2a7ae6", "#1650c8"], e: [0, 4, 12, 30, 70] };
const peakSky = { c: ["#fff27a", "#ffc84a", "#ff7a8a", "#7a4ab8", "#3a1a6a"], e: [0, 3, 9, 22, 50] };
// inside the eye there is no sky: the dome is the set (a warm / cool void beyond it, never seen)
const jellySky = { c: ["#6a3a2a", "#5a2e30", "#46243a", "#2e1a34", "#1a1024"], e: [0, 4, 12, 26, 55] };
const eyeNoonSky = { c: ["#2a5a7a", "#244a6e", "#1e3a62", "#162a50", "#0e1a38"], e: [0, 4, 12, 26, 55] };

// ---- the suns: pinned to WORLD bearings ----
export type SunKey = "gold" | "noon" | "eye";
/** WORLD sun bearings per sun group (deg, atan2(z, x) of the horizontal vector TOWARD the sun) + elevations (deg) */
export const SUN_BEARING: Record<SunKey, number> = { gold: 158, noon: 115, eye: 90 };
export const SUN_EL: Record<SunKey, number> = { gold: 12, noon: 52, eye: 6 };
/** unit WORLD direction the light TRAVELS in (from the sun into the scene) for a sun group */
export const sunTravel = (key: SunKey): V3 => {
  const b = (SUN_BEARING[key] * Math.PI) / 180, e = (SUN_EL[key] * Math.PI) / 180;
  return [-Math.cos(b) * Math.cos(e), -Math.sin(e), -Math.sin(b) * Math.cos(e)];
};
const KEY_OF: Record<Look, SunKey> = { golden: "gold", jelly: "eye", noon: "noon", eyenoon: "eye", peak: "noon" };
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
/** solved from the OWNER shot of each group (SUN_FROM: shot 3 uses shot 1's sun, 6 uses 4's, 5 uses 2's) */
const sunOf = (id: number, key: SunKey) => ({ az: azFor(id, SUN_BEARING[key]), el: SUN_EL[key] });

// ---- light presets ----
const SUN_GOLD = sunOf(1, "gold"), SUN_NOON = sunOf(4, "noon"), SUN_EYE = sunOf(2, "eye");
// the golden hillside: a honey low sun, BLUE shade
const golden = mk(gold, { ...SUN_GOLD, lit: [1.72, 1.36, 0.92], shade: [0.24, 0.31, 0.64], lift: [0.03, 0.042, 0.095], term: 0.07, lambert: 0.28, sideK: 0.84,
  charTint: [1.0, 0.94, 0.84], sideTint: [0.78, 0.88, 1.08], charShade: 0.84, charGrad: 0.07, sunCol: "#ffd49a", sunI: 5.2, sky: "#c8dcf6", ground: "#6a7a5a", hemiI: 0.46,
  fog: "#a8b4dc", actorShadow: true, bias: -0.0005, normalBias: 0.025 });
// inside the eye: the amber pupil light, a warm glowing gel, plum-blue shade (faces readable)
const jelly = mk(gold, { ...SUN_EYE, lit: [2.1, 1.55, 1.0], shade: [0.26, 0.2, 0.42], lift: [0.05, 0.035, 0.06], term: 0.08, lambert: 0.3, sideK: 0.84,
  charTint: [1.04, 0.96, 0.9], sideTint: [0.86, 0.8, 1.08], charShade: 0.82, charGrad: 0.07, sunCol: "#ffc27a", sunI: 4.8, sky: "#e8a07a", ground: "#3a2238", hemiI: 0.5,
  fog: "#4a2a3a", actorShadow: false, bias: -0.0005, normalBias: 0.025 });
// THE TURN: clear blue noon: a crisp white high sun, cool clean shade, saturated sky
const noon = mk(gold, { ...SUN_NOON, lit: [1.62, 1.6, 1.52], shade: [0.2, 0.3, 0.62], lift: [0.03, 0.045, 0.09], term: 0.06, lambert: 0.32, sideK: 0.86,
  charTint: [1.0, 0.99, 0.97], sideTint: [0.78, 0.9, 1.12], charShade: 0.86, charGrad: 0.06, sunCol: "#fff8ea", sunI: 5.6, sky: "#8ec4ff", ground: "#5a7a4a", hemiI: 0.55,
  fog: "#9cc8f4", actorShadow: true, bias: -0.0005, normalBias: 0.025 });
// inside the eye at noon: cool blue pupil light, aqua gel
const eyenoon = mk(jelly, { lit: [1.5, 1.75, 2.1], shade: [0.14, 0.22, 0.5], lift: [0.025, 0.04, 0.08], charTint: [0.96, 1.0, 1.05], sideTint: [0.72, 0.86, 1.15],
  charShade: 0.84, sunCol: "#cfe8ff", sunI: 4.6, sky: "#7ab8e8", ground: "#182a44", hemiI: 0.5, fog: "#1e3050" });
// THE PEAK: a hard pop-art warm-white key, magenta-navy shade, saturation up (noon sun)
const peak = mk(noon, { lit: [2.45, 2.15, 1.25], shade: [0.32, 0.08, 0.44], lift: [0.03, 0.01, 0.065], term: 0.05,
  charTint: [1.08, 1.02, 0.86], sideTint: [1.1, 0.58, 1.2], charShade: 0.64, sunCol: "#fff2b0", sunI: 7.0, sky: "#8a6ad8", ground: "#4a1a5a", hemiI: 0.3, fog: "#4a3a8a" });
const L = (P: LightPreset, sky: LookDef["sky"], sat: number, near: number, far: number, bounce: C3, sunDisc = false, shadowMin = 8, cardGain = 1.03): LookDef =>
  ({ light: P, sky, fog: [P.fog, near, far], sat, bounce, sunAz: P.az, sunEl: P.el, sunDisc, near: 0.03, shadowMin, cardGain });
// fog = a BLUE / lavender distance haze (never beige) that only starts past each set's depth, so faces + text stay clean; the
// valley haze is sets' own aerial perspective + lightfx's soft glow, guarded off faces.
export const LOOKS: Record<Look, LookDef> = {
  golden: L(golden, goldSky, 1.06, 90, 5200, [0.035, 0.026, 0.014], true),
  jelly: L(jelly, jellySky, 1.08, 14, 60, [0.045, 0.03, 0.02]),
  noon: L(noon, noonSky, 1.08, 140, 7000, [0.02, 0.028, 0.02]),
  eyenoon: L(eyenoon, eyeNoonSky, 1.04, 14, 60, [0.014, 0.024, 0.036]),
  peak: L(peak, peakSky, 1.18, 30, 1600, [0.03, 0.02, 0.045]),
};
