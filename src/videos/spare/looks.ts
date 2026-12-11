// "Spare Part" per-look light rigs (OWNER: agent a, sets + looks). RULE 3: a low sun, long shadows, blue shade, haze; the light CHANGES
// when the story turns, with a VISIBLE cause. Sun azimuths are CAMERA-RELATIVE (bridge/lights.ts): 0 = ahead (backlight), +90 = screen
// right, 180 = behind the camera; world.ts freezes the sun per shot from the shot's mean view direction (SUN_FROM: 2, 5, 6 use shot 1's
// view). Every sun is PINNED TO A WORLD BEARING and its camera-relative az is SOLVED from the owner shot's mean view.
// Skies: 5 stops c[i] at elevation e[i] deg, ON-SCREEN colours. lit / shade / lift are linear multipliers for the world two-tone
// (bridge/shade.ts TONE); charTint / sideTint / charShade tint the character cards (CHAR).
//
// The colour arc (LEAD FIRST PASS: tune all four to RULE 3):
//   "park"    THE PARK (1, 2, 5, 6): the low golden sun behind BEAN (bearing 285, el 9: a warm rim + backlight, LONG shadows toward the
//             lens), blue shade, a warm haze toward the horizon; faces warm + clean (a warm bounce from the lawn). FOLLOW (6) = exactly the
//             hook's look (THE LOOP).
//   "jungle"  THE JUNGLE (3): the low sun through the canopy (bearing 280, el 12): green-gold, warm haze, cool green-blue shade.
//   "garage"  THE GARAGE before the turn (4, 556-586): DIM + cool blue; the sun is outside behind the closed door (only the slit glows):
//             low sunI, a cool hemi; faces still readable (the chief's face must read in the dark: a soft cool fill).
//   "shop"    THE TURN (4, ramp 586-606): the door is up: the low gold sun FLOODS in straight toward the lens (same az / el as "garage": only
//             colour + strength change, so no shadow swings), warm shade lift, haze + motes in the doorway light.
// SUN GROUPS (equal az inside each, so ramps + shared suns never swing a shadow): park, jungle, garage (garage + shop).
import { LIGHTS, LightPreset } from "../bridge/lights";
import { Look, SHOTS, V3, camAt, PARK_SUN_BEARING, PARK_SUN_EL, JUNGLE_SUN_BEARING, JUNGLE_SUN_EL, GAR_SUN_BEARING, GAR_SUN_EL } from "./story";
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
const parkSky = { c: ["#ffd08a", "#ffc07a", "#ffae72", "#f09a86", "#8aa0d8"], e: [0, 3.5, 10, 24, 55] };
const jungleSky = { c: ["#ffe0a0", "#f8d090", "#d8c890", "#8ab8a0", "#6a98b8"], e: [0, 3.5, 10, 24, 55] };
const garageSky = { c: ["#ffd08a", "#ffc07a", "#ffae72", "#f09a86", "#8aa0d8"], e: [0, 3.5, 10, 24, 55] };

// ---- the suns: pinned to WORLD bearings ----
export type SunKey = "park" | "jungle" | "garage";
/** WORLD sun bearings per sun group (deg, atan2(z, x) of the horizontal vector TOWARD the sun) + elevations (deg). 270 = -z, 90 = +z, 180 = -x. */
// (agent a) the bearings are tuned off story's first pass (PARK 285/9, JUNGLE 280/12, GARAGE 272/8) so the DISC sits inside the frames:
//   park 280/9: the disc on the right edge of C1hook (just past his screen-right fist), in C2row / C5meme / C1name / C6follow upper right;
//   garage 263/5: through THE DOOR OPENING from C4door (the disc in the opening's upper half once the door is up = THE visible cause; the
//   floor flood runs straight toward the lens). Only sets / lightfx / looks read these (story's PARK_SUN_* etc. stay the lead's first pass).
export const SUN_BEARING: Record<SunKey, number> = { park: PARK_SUN_BEARING, jungle: JUNGLE_SUN_BEARING, garage: GAR_SUN_BEARING };
export const SUN_EL: Record<SunKey, number> = { park: PARK_SUN_EL, jungle: JUNGLE_SUN_EL, garage: GAR_SUN_EL };
/** unit WORLD direction the light TRAVELS in (from the sun into the scene) for a sun group */
export const sunTravel = (key: SunKey): V3 => {
  const b = (SUN_BEARING[key] * Math.PI) / 180, e = (SUN_EL[key] * Math.PI) / 180;
  return [-Math.cos(b) * Math.cos(e), -Math.sin(e), -Math.sin(b) * Math.cos(e)];
};
const KEY_OF: Record<Look, SunKey> = { park: "park", jungle: "jungle", garage: "garage", shop: "garage" };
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
const SUN_PK = sunOf(1, "park"), SUN_JU = sunOf(3, "jungle"), SUN_GA = sunOf(4, "garage");
// THE PARK: the low warm sun behind him (backlight + rim), warm bounce on faces, blue shade, haze
const park = mk(goldP, { ...SUN_PK, lit: [2.1, 1.7, 1.25], shade: [0.6, 0.64, 0.98], lift: [0.1, 0.09, 0.13], term: 0.06, lambert: 0.35, sideK: 0.86,
  charTint: [1.0, 0.98, 0.95], sideTint: [0.86, 0.9, 1.08], charShade: 0.9, charGrad: 0.05, sunCol: "#ffc070", sunI: 4.0, sky: "#a8c0f0", ground: "#6a7a4a", hemiI: 0.95,
  fog: "#f4d8b0", actorShadow: true, bias: -0.0005, normalBias: 0.025 });
// THE JUNGLE: the low sun through the canopy, green-gold, cool green-blue shade
const jungle = mk(park, { ...SUN_JU, lit: [1.95, 1.75, 1.2], shade: [0.5, 0.66, 0.85], lift: [0.07, 0.1, 0.09], sunCol: "#ffcf80", sunI: 3.6, sky: "#9ad0b8", ground: "#3e5a2a",
  hemiI: 0.85, fog: "#d8e0b0" });
// THE GARAGE (before the turn): dim, cool blue (the sun outside, the door down)
// (QA2-B19) about a stop darker: the door slit + the hanging bulb are the only pools of light before THE TURN
const garage = mk(park, { ...SUN_GA, lit: [0.5, 0.54, 0.72], shade: [0.2, 0.24, 0.46], lift: [0.025, 0.03, 0.07], sunCol: "#ffb070", sunI: 0.4, sky: "#5a6498", ground: "#24242e",
  hemiI: 0.38, fog: "#3a4262", charTint: [0.72, 0.76, 0.92] });
// THE TURN: the door is up, the low gold sun floods in
// (agent a) the shaded walls warm up hard with the flood (the sunlit floor bounces gold into the whole room): THE TURN reads everywhere
const shop = mk(garage, { lit: [2.4, 1.85, 1.25], shade: [0.86, 0.72, 0.72], lift: [0.2, 0.13, 0.07], sunCol: "#ffc878", sunI: 4.4, hemiI: 0.95, sky: "#e8c0a0",
  fog: "#f0d0a8", sideTint: [1.0, 0.95, 0.95], charTint: [1.0, 0.98, 0.95] });
const L = (P: LightPreset, sky: LookDef["sky"], sat: number, near: number, far: number, bounce: C3, sunDisc = false, shadowMin = 8, cardGain = 1.03): LookDef =>
  ({ light: P, sky, fog: [P.fog, near, far], sat, bounce, sunAz: P.az, sunEl: P.el, sunDisc, near: 0.03, shadowMin, cardGain });
// sunDisc: ON everywhere: outdoors the low sun = the visible source (kept out of the watermark corner); in the garage the walls + the closed
// roller door hide it (depth-tested) until the door rolls up: then the disc shines in the opening (THE TURN's visible cause).
export const LOOKS: Record<Look, LookDef> = {
  park: L(park, parkSky, 1.08, 30, 160, [0.2, 0.16, 0.08], true, 8),
  jungle: L(jungle, jungleSky, 1.08, 14, 80, [0.12, 0.16, 0.08], true, 8),
  garage: L(garage, garageSky, 1.0, 30, 240, [0.08, 0.08, 0.12], true, 6),
  shop: L(shop, garageSky, 1.1, 30, 240, [0.24, 0.15, 0.07], true, 6),
};
