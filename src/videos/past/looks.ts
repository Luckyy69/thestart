// "Past" per-look light rigs (OWNER: agent a, sets + looks). RULE 3: a LOW SUN, long shadows, blue shade, haze; the light CHANGES when
// the story turns, with a VISIBLE cause. Sun azimuths are CAMERA-RELATIVE (bridge/lights.ts): 0 = ahead (backlight), +90 = screen right,
// 180 = behind the camera; world.ts freezes the sun per shot from the shot's mean view direction (SUN_FROM: 4 uses shot 1's view). Every sun
// is PINNED TO A WORLD BEARING and its camera-relative az is SOLVED from the owner shot's mean view.
// Skies: 5 stops c[i] at elevation e[i] deg, ON-SCREEN colours. lit / shade / lift are linear multipliers for the world two-tone
// (bridge/shade.ts TONE); charTint / sideTint / charShade tint the character cards (CHAR).
//
// The colour arc (LEAD FIRST PASS (copied from bones' golden / site / dim / flood rigs): tune all four to RULE 3):
//   "golden"   THE PARK (1, 4 = THE LOOP): the LOW golden-hour sun (PARK_SUN_BEARING 281, el 6: from the back, a touch screen-right = warm
//              rims + side light): LONG shadows across the lawn, BLUE SHADE, warm haze + motes; THE SUN DISC visible (world sunDisc ON: C1hook
//              low screen-right, C4duo beside them); faces warm + clean; the teal hoodie + PAL's mustard sweater stay distinct; THE LIGHT
//              TRAIL's warm sparkles read against the lawn (not lost in the haze).
//   "studio"   THE PICTURE BAY (2): a cosy warm studio: warm desk-lamp key (STUDIO_KEY_BEARING / EL), the cool-cream glow of the monitors + THE
//              PICTURE's light-table glow from below on the crew, soft amber-plum shade (never murky); the lavender crew clean.
//   "dim"      THE CONTROL CORNER before the lamp (301 only, ramping out by 309): a cool readable blue STANDBY (never black), dark monitors.
//   "onair"    THE CONTROL CORNER live (309-538): THE ON AIR LAMP's warm red accent from above (ONAIR_KEY_BEARING / EL) + the monitors' warm
//              glow: a lively warm key, soft violet shade; "DELAY" / "LIVE", the cans' labels, "SYNCED" + the editor's face clean + readable.
import { LIGHTS, LightPreset } from "../bridge/lights";
import { Look, SHOTS, V3, camAt, PARK_SUN_BEARING, PARK_SUN_EL, STUDIO_KEY_BEARING, STUDIO_KEY_EL, ONAIR_KEY_BEARING, ONAIR_KEY_EL } from "./story";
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
const goldenSky = { c: ["#ffd08a", "#ffb47a", "#f49c8e", "#c99cc8", "#7e96dc"], e: [0, 3.5, 10, 24, 55] };   // golden horizon -> peach -> lilac -> evening blue (calm behind the hook)
const roomSky = { c: ["#d8b080", "#d8b080", "#c8a070", "#b08a60", "#907050"], e: [0, 3.5, 10, 24, 55] };   // never seen (a closed room)

// ---- the suns: pinned to WORLD bearings ----
export type SunKey = "park" | "studio" | "onair";
/** WORLD sun bearings per sun group (deg, atan2(z, x) of the horizontal vector TOWARD the sun) + elevations (deg). 270 = -z, 90 = +z, 180 = -x. */
export const SUN_BEARING: Record<SunKey, number> = { park: PARK_SUN_BEARING, studio: STUDIO_KEY_BEARING, onair: ONAIR_KEY_BEARING };
export const SUN_EL: Record<SunKey, number> = { park: PARK_SUN_EL, studio: STUDIO_KEY_EL, onair: ONAIR_KEY_EL };
/** unit WORLD direction the light TRAVELS in (from the sun into the scene) for a sun group */
export const sunTravel = (key: SunKey): V3 => {
  const b = (SUN_BEARING[key] * Math.PI) / 180, e = (SUN_EL[key] * Math.PI) / 180;
  return [-Math.cos(b) * Math.cos(e), -Math.sin(e), -Math.sin(b) * Math.cos(e)];
};
const KEY_OF: Record<Look, SunKey> = { golden: "park", studio: "studio", dim: "onair", onair: "onair" };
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
// Both park shots freeze their sun from SHOT 1's mean view (story SUN_FROM 4 -> 1): one az = one WORLD bearing (no swing at the cut / the loop).
const SUN_PK = sunOf(1, "park"), SUN_SI = sunOf(2, "studio"), SUN_FL = sunOf(3, "onair");
// THE PARK at golden hour: a warm low side / back light + rims, warm bounce on faces, BLUE shade, warm haze
const golden = mk(goldP, { ...SUN_PK, lit: [2.1, 1.6, 1.05], shade: [0.42, 0.46, 0.74], lift: [0.05, 0.05, 0.1], term: 0.06, lambert: 0.35, sideK: 0.86,
  charTint: [1.0, 0.97, 0.95], sideTint: [0.86, 0.92, 1.08], charShade: 0.9, charGrad: 0.05, sunCol: "#ffb070", sunI: 3.6, sky: "#9aa8e0", ground: "#5a6a3a", hemiI: 0.8,
  fog: "#f0c0a0", actorShadow: true, bias: -0.0005, normalBias: 0.025 });
// THE PICTURE BAY: a warm desk-lamp key, the monitors' cool-cream glow, amber-plum shade (readable, never murky)
const studio = mk(golden, { ...SUN_SI, lit: [1.55, 1.3, 1.05], shade: [0.8, 0.6, 0.68], lift: [0.08, 0.05, 0.07], sunCol: "#ffd090", sunI: 2.6, sky: "#ffc8a8", ground: "#7a3a4a",
  hemiI: 1.0, fog: "#a85a6a", charTint: [1.0, 0.97, 0.95], sideTint: [0.95, 0.9, 1.0] });
// THE CONTROL CORNER before the ON AIR lamp: a cool blue standby (dim but readable)
const dim = mk(golden, { ...SUN_FL, lit: [0.95, 1.05, 1.45], shade: [0.36, 0.38, 0.6], lift: [0.06, 0.06, 0.1], sunCol: "#a8b8ff", sunI: 1.6, sky: "#8a90d8", ground: "#3a3060",
  hemiI: 0.9, fog: "#4a4a7a", charTint: [0.92, 0.95, 1.05], sideTint: [0.9, 0.92, 1.08] });
// THE CONTROL CORNER live: THE ON AIR lamp's warm red accent + the monitors' warm glow, soft violet shade (first pass = bones' flood: tune warmer)
const onair = mk(dim, { lit: [1.6, 1.38, 1.18], shade: [0.66, 0.56, 0.74], lift: [0.07, 0.07, 0.09], sunCol: "#ffd8c0", sunI: 3.0, sky: "#e8e0ff", ground: "#4a3a5a",
  hemiI: 1.0, fog: "#6a5a8a", charTint: [1.0, 0.98, 0.95], sideTint: [0.94, 0.94, 1.04] });
const L = (P: LightPreset, sky: LookDef["sky"], sat: number, near: number, far: number, bounce: C3, sunDisc = false, shadowMin = 8, cardGain = 1.03): LookDef =>
  ({ light: P, sky, fog: [P.fog, near, far], sat, bounce, sunAz: P.az, sunEl: P.el, sunDisc, near: 0.03, shadowMin, cardGain });
// sunDisc: ON in the park (THE SUN DISC must be in frame at least once: C1hook + C4duo), OFF in the closed studio.
export const LOOKS: Record<Look, LookDef> = {
  golden: L(golden, goldenSky, 1.1, 45, 650, [0.14, 0.1, 0.06], true, 6),
  studio: L(studio, roomSky, 1.08, 30, 200, [0.14, 0.1, 0.06], false, 8),
  dim: L(dim, roomSky, 1.0, 30, 200, [0.06, 0.07, 0.12], false, 8),
  onair: L(onair, roomSky, 1.06, 30, 200, [0.12, 0.11, 0.1], false, 8),
};
