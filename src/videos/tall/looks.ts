// "Morning Giant" per-look light rigs (OWNER: agent a, sets + looks). RULE 3: a low sun, long shadows, blue shade, haze; the
// light CHANGES when the story turns. Sun azimuths are CAMERA-RELATIVE (bridge/lights.ts): 0 = ahead (backlight), +90 = screen
// right, 180 = behind the camera; world.ts freezes the sun per shot from the shot's mean view direction (SUN_FROM shares a sun
// between shots). Every sun is PINNED TO A WORLD BEARING (SUN_BEARING / SUN_EL) and its camera-relative az is SOLVED from the
// owner shot's mean view, so the light stays locked whatever the cameras do. Skies: 5 stops c[i] at elevation e[i] deg,
// ON-SCREEN colours (world.ts pre-inverts the tone map). lit / shade / lift are linear multipliers for the world two-tone
// (bridge/shade.ts TONE); charTint / sideTint / charShade tint the character cards (CHAR). lightfx reads sunTravel(key).
//
// LEAD FIRST PASS (agent a tunes). The colour arc: "dawn" the SUNRISE bedroom (a low honey-gold sun pouring through the open
// window in the back wall: backlight, long window-shaped pools + long shadows toward the camera, BLUE shade, warm dust) ->
// "eve" (126-150, the timelapse: the light sweeps across and drops to a BLUE EVENING: cool shade, a last pink-orange sky in the
// window, a warm lamp) -> "spine" (the warm AMBER cavern inside his back: a low warm key from screen-left, violet-blue shade,
// haze) -> HARD CUT "peak" (pop-art: hot yellow-orange key, magenta-navy shade) -> "night" (the MOONLIT bedroom: a cold blue
// moon through the window, deep indigo shade, a small warm nightlight) -> THE TURN (651) "space" (cold: a HARD white low sun
// on Earth's limb as a rim light through the porthole, blue earthshine fill, inky shade) -> "morning" (DAWN again: pink-gold
// low sun over the garden + into the bedroom, long shadows, blue shade, haze).
// SUN GROUPS (equal az/el inside each, so ramps + shared suns never move a shadow):
//   room : dawn = eve = peak = morning (shots 1, 3, 6; SUN_FROM 3:1, 6:1). Low (9 deg) through the back window (backlight).
//   night: night (shot 4; SUN_FROM 4:1: solved from shot 1's view). The moon (16 deg) through the same window.
//   spine: spine (shot 2). Low (12 deg) from screen-left-back.
//   space: space (shot 5). Very low (6 deg) from behind the porthole, right of it (a hard rim).
// NO hard shadow edge may cross a face (world.ts: character cards receive no sun shadows).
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

// ---- skies (on-screen colours, elevation stops in degrees: seen through the window / the porthole) ----
const dawnSky = { c: ["#ffd08a", "#ffbc80", "#f2b0a0", "#9ab4e0", "#5a86d0"], e: [0, 3, 9, 22, 50] };
const eveSky = { c: ["#ffb070", "#e88a7a", "#8a7ab8", "#3a4a90", "#1a2460"], e: [0, 2, 7, 18, 45] };
const nightSky = { c: ["#2a3a6a", "#1e2c58", "#141e44", "#0c1430", "#060a1c"], e: [0, 4, 12, 26, 55] };
const spineSky = { c: ["#6a3a2a", "#5a2e30", "#46243a", "#2e1a34", "#1a1024"], e: [0, 4, 12, 26, 55] };
const peakSky = { c: ["#fff27a", "#ffc84a", "#ff7a8a", "#7a4ab8", "#3a1a6a"], e: [0, 3, 9, 22, 50] };
const spaceSky = { c: ["#05060c", "#05060c", "#04050a", "#030409", "#020307"], e: [0, 10, 30, 60, 90] };
const mornSky = { c: ["#ffc890", "#ffb48a", "#f0a8b0", "#a8bce8", "#6a90d8"], e: [0, 3, 9, 22, 50] };

// ---- the suns: pinned to WORLD bearings ----
export type SunKey = "room" | "night" | "spine" | "space";
/** WORLD sun bearings per sun group (deg, atan2(z, x) of the horizontal vector TOWARD the sun) + elevations (deg) */
export const SUN_BEARING: Record<SunKey, number> = { room: 245, night: 268, spine: 242, space: 271 };
export const SUN_EL: Record<SunKey, number> = { room: 17, night: 16, spine: 12, space: 1.2 };
/** unit WORLD direction the light TRAVELS in (from the sun into the scene) for a sun group */
export const sunTravel = (key: SunKey): V3 => {
  const b = (SUN_BEARING[key] * Math.PI) / 180, e = (SUN_EL[key] * Math.PI) / 180;
  return [-Math.cos(b) * Math.cos(e), -Math.sin(e), -Math.sin(b) * Math.cos(e)];
};
const KEY_OF: Record<Look, SunKey> = { dawn: "room", eve: "room", peak: "room", morning: "room", night: "night", spine: "spine", space: "space" };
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
/** solved from the OWNER shot of each group (SUN_FROM: shots 3, 4 + 6 use shot 1's sun) */
const sunOf = (id: number, key: SunKey) => ({ az: azFor(id, SUN_BEARING[key]), el: SUN_EL[key] });

// ---- light presets ----
const SUN_ROOM = sunOf(1, "room"), SUN_NIGHT = sunOf(1, "night"), SUN_SPINE = sunOf(2, "spine"), SUN_SPACE = sunOf(5, "space");
// the sunrise bedroom: a honey low sun through the back window (backlight), BLUE shade
const dawn = mk(gold, { ...SUN_ROOM, lit: [1.95, 1.5, 1.0], shade: [0.24, 0.31, 0.64], lift: [0.03, 0.042, 0.095], term: 0.07, lambert: 0.28, sideK: 0.84,
  charTint: [1.0, 0.94, 0.84], sideTint: [0.78, 0.88, 1.08], charShade: 0.84, charGrad: 0.07, sunCol: "#ffd49a", sunI: 5.2, sky: "#c8dcf6", ground: "#6a5a4a", hemiI: 0.5,
  fog: "#a8b4dc", actorShadow: true, bias: -0.0005, normalBias: 0.025 });
// the blue evening (the end of the timelapse): cool shade, a pink-orange last light
const eve = mk(dawn, { lit: [1.5, 1.05, 0.95], shade: [0.16, 0.22, 0.58], lift: [0.025, 0.04, 0.1], charTint: [0.92, 0.94, 1.04], sideTint: [0.74, 0.84, 1.16],
  sunCol: "#ff9a70", sunI: 3.2, sky: "#7a8ad8", ground: "#2a3048", hemiI: 0.6, fog: "#4a5a90" });
// the spine cavern: a warm amber low key, violet-blue shade
const spine = mk(gold, { ...SUN_SPINE, lit: [2.0, 1.45, 0.92], shade: [0.26, 0.22, 0.5], lift: [0.04, 0.03, 0.07], term: 0.08, lambert: 0.3, sideK: 0.84,
  charTint: [1.04, 0.95, 0.86], sideTint: [0.8, 0.82, 1.1], charShade: 0.84, charGrad: 0.07, sunCol: "#ffc27a", sunI: 4.8, sky: "#e8a08a", ground: "#4a2830", hemiI: 0.55,
  fog: "#5a3a50", actorShadow: true, bias: -0.0005, normalBias: 0.025 });
// THE PEAK: hot pop-art key, magenta-navy shade (the room sun)
const peak = mk(dawn, { lit: [2.45, 1.85, 1.15], shade: [0.32, 0.08, 0.44], lift: [0.03, 0.01, 0.065], term: 0.05,
  charTint: [1.08, 1.0, 0.86], sideTint: [1.1, 0.58, 1.2], charShade: 0.64, sunCol: "#fff2b0", sunI: 7.0, sky: "#8a6ad8", ground: "#4a1a5a", hemiI: 0.3, fog: "#4a3a8a" });
// the moonlit night: a cold blue moon through the window, indigo shade
const night = mk(gold, { ...SUN_NIGHT, lit: [0.95, 1.15, 1.6], shade: [0.07, 0.1, 0.26], lift: [0.012, 0.02, 0.06], term: 0.06, lambert: 0.3, sideK: 0.84,
  charTint: [0.8, 0.88, 1.08], sideTint: [0.66, 0.78, 1.2], charShade: 0.8, charGrad: 0.06, sunCol: "#a8c4ff", sunI: 2.6, sky: "#3a4a8a", ground: "#141a30", hemiI: 0.45,
  fog: "#1a2448", actorShadow: true, bias: -0.0005, normalBias: 0.025 });
// THE TURN: space: a hard white low sun (rim) on Earth's limb, blue earthshine, inky shade
const space = mk(gold, { ...SUN_SPACE, lit: [2.2, 2.1, 2.0], shade: [0.1, 0.14, 0.3], lift: [0.02, 0.035, 0.08], term: 0.04, lambert: 0.32, sideK: 0.9,
  charTint: [0.96, 0.98, 1.04], sideTint: [0.7, 0.86, 1.2], charShade: 0.8, charGrad: 0.06, sunCol: "#ffffff", sunI: 6.0, sky: "#6aa0ff", ground: "#101830", hemiI: 0.55,
  fog: "#0a1020", actorShadow: true, bias: -0.0005, normalBias: 0.025 });
// home: DAWN in the garden + the bedroom, pink-gold, long shadows, blue shade
const morning = mk(dawn, { lit: [2.0, 1.45, 1.05], shade: [0.22, 0.3, 0.66], charTint: [1.02, 0.94, 0.86], sunCol: "#ffc89a", sky: "#d0dcf6" });
const L = (P: LightPreset, sky: LookDef["sky"], sat: number, near: number, far: number, bounce: C3, sunDisc = false, shadowMin = 8, cardGain = 1.03): LookDef =>
  ({ light: P, sky, fog: [P.fog, near, far], sat, bounce, sunAz: P.az, sunEl: P.el, sunDisc, near: 0.03, shadowMin, cardGain });
// fog = a BLUE / lavender distance haze that only starts past each set's depth, so faces + text stay clean.
export const LOOKS: Record<Look, LookDef> = {
  dawn: L(dawn, dawnSky, 1.06, 30, 200, [0.035, 0.026, 0.014], true),
  eve: L(eve, eveSky, 1.06, 24, 160, [0.014, 0.02, 0.036], true),
  spine: L(spine, spineSky, 1.06, 18, 90, [0.04, 0.028, 0.02]),
  peak: L(peak, peakSky, 1.18, 6, 60, [0.03, 0.02, 0.045]),
  night: L(night, nightSky, 1.04, 24, 160, [0.01, 0.014, 0.03]),
  space: L(space, spaceSky, 1.08, 400, 4000, [0.012, 0.02, 0.04]),
  morning: L(morning, mornSky, 1.06, 30, 200, [0.035, 0.026, 0.016], true),
};
