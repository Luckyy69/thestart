// "Upside Down" per-look light rigs (OWNER: agent a, sets + looks). RULE 3: a LOW SUN, long shadows, blue shade, haze; the light CHANGES
// when the story turns, with a VISIBLE cause. Sun azimuths are CAMERA-RELATIVE (bridge/lights.ts): 0 = ahead (backlight), +90 = screen right,
// 180 = behind the camera; world.ts freezes the sun per shot from the shot's mean view direction (SUN_FROM: 4 uses shot 1's view). Every sun
// is PINNED TO A WORLD BEARING and its camera-relative az is SOLVED from the owner shot's mean view.
// Skies: 5 stops c[i] at elevation e[i] deg, ON-SCREEN colours. lit / shade / lift are linear multipliers for the world two-tone
// (bridge/shade.ts TONE); charTint / sideTint / charShade tint the character cards (CHAR).
// THE ROLL: the world's light is world-fixed: when the camera rolls 180 deg the sky gradient + THE SUN DISC + the shadows simply appear
// upside down (nothing to do here; check that the flipped frames still read warm + clean).
//
// The colour arc (LEAD FIRST PASS (derived from stomach's golden / factory rigs): tune all four to RULE 3):
//   "golden"   THE PARK (1, 4 = THE LOOP): the LOW golden-hour sun (PARK_SUN_BEARING 278, el 6: from the back, a touch screen-right = warm
//              rims + side light): LONG shadows across the lawn, BLUE SHADE, warm haze + motes; THE SUN DISC visible (world sunDisc ON: frame
//              0 in the flipped sky below BEAN, C4follow beside him); his face warm + clean; the teal hoodie stays distinct.
//   "cinema"   THE EYE CINEMA (2): a warm golden key from THE LENS WINDOW (EYE_KEY_BEARING / EL: low, from the front wall toward the screen)
//              + warm sconce fill; plum-velvet shade (never murky); the screen picture + "LENS" / "FLIP" + Brainy's face clean + readable.
//   "dusk"     THE STUDY before the lamp (249 only, ramping out by 257): a cool blue-violet dusk from the window, dim but READABLE (never
//              black), the chandelier's blue pilot flames.
//   "lamplit"  THE STUDY lit (257-586): THE GAS CHANDELIER's warm sepia-gold key from above (STUDY_KEY_BEARING / EL), soft brown-violet
//              shade, warm bounce off the wood; faces + "DAY 8" clean + readable, both ways up.
import { LIGHTS, LightPreset } from "../bridge/lights";
import { Look, SHOTS, V3, camAt, PARK_SUN_BEARING, PARK_SUN_EL, EYE_KEY_BEARING, EYE_KEY_EL, STUDY_KEY_BEARING, STUDY_KEY_EL } from "./story";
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
const goldenSky = { c: ["#ffd08a", "#ffb87a", "#f6a090", "#c99cc8", "#7e96dc"], e: [0, 3.5, 10, 24, 55] };   // golden horizon -> peach -> lilac -> evening blue
const roomSky = { c: ["#b05a70", "#b05a70", "#a04a64", "#8a3a58", "#702a48"], e: [0, 3.5, 10, 24, 55] };   // never seen (closed rooms)

// ---- the suns: pinned to WORLD bearings ----
export type SunKey = "park" | "eye" | "study";
/** WORLD sun bearings per sun group (deg, atan2(z, x) of the horizontal vector TOWARD the sun) + elevations (deg). 270 = -z, 90 = +z, 180 = -x. */
export const SUN_BEARING: Record<SunKey, number> = { park: PARK_SUN_BEARING, eye: EYE_KEY_BEARING, study: STUDY_KEY_BEARING };
export const SUN_EL: Record<SunKey, number> = { park: PARK_SUN_EL, eye: EYE_KEY_EL, study: STUDY_KEY_EL };
/** unit WORLD direction the light TRAVELS in (from the sun into the scene) for a sun group */
export const sunTravel = (key: SunKey): V3 => {
  const b = (SUN_BEARING[key] * Math.PI) / 180, e = (SUN_EL[key] * Math.PI) / 180;
  return [-Math.cos(b) * Math.cos(e), -Math.sin(e), -Math.sin(b) * Math.cos(e)];
};
const KEY_OF: Record<Look, SunKey> = { golden: "park", cinema: "eye", dusk: "study", lamplit: "study" };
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
const SUN_PK = sunOf(1, "park"), SUN_EY = sunOf(2, "eye"), SUN_ST = sunOf(3, "study");
// THE PARK at golden hour: a warm low side / back light + rims, warm bounce on faces, BLUE shade, warm haze
const golden = mk(goldP, { ...SUN_PK, lit: [2.1, 1.6, 1.05], shade: [0.42, 0.46, 0.74], lift: [0.05, 0.05, 0.1], term: 0.06, lambert: 0.35, sideK: 0.86,
  charTint: [1.0, 0.97, 0.95], sideTint: [0.86, 0.92, 1.08], charShade: 0.9, charGrad: 0.05, sunCol: "#ffb070", sunI: 3.6, sky: "#9aa8e0", ground: "#5a6a3a", hemiI: 0.8,
  fog: "#f0c0a0", actorShadow: true, bias: -0.0005, normalBias: 0.025 });
// THE EYE CINEMA: a warm golden key from the lens window, warm sconce fill, plum shade (readable, never murky)
const cinema = mk(golden, { ...SUN_EY, lit: [1.9, 1.5, 1.1], shade: [0.5, 0.36, 0.48], lift: [0.08, 0.05, 0.07], sunCol: "#ffd090", sunI: 2.6, sky: "#ffc8a8", ground: "#7a3a4a",
  hemiI: 1.0, fog: "#a85a6a", charTint: [1.0, 0.97, 0.95], sideTint: [0.95, 0.9, 1.0] });
// THE STUDY before the lamp: a cool blue-violet dusk (dim but readable)
const dusk = mk(golden, { ...SUN_ST, lit: [0.78, 0.92, 1.5], shade: [0.32, 0.36, 0.64], lift: [0.05, 0.06, 0.12], sunCol: "#a0b0ff", sunI: 1.5, sky: "#7a84d8", ground: "#2e2a60",
  hemiI: 0.9, fog: "#4a4a7a", charTint: [0.92, 0.95, 1.05], sideTint: [0.9, 0.92, 1.08] });
// THE STUDY lit: the gas chandelier's warm sepia-gold key from above, soft brown-violet shade
const lamplit = mk(dusk, { lit: [2.0, 1.55, 1.05], shade: [0.48, 0.38, 0.42], lift: [0.08, 0.06, 0.05], sunCol: "#ffcf8a", sunI: 2.7, sky: "#ffd8a8", ground: "#5a3a2a",
  hemiI: 1.0, fog: "#8a6a4a", charTint: [1.0, 0.96, 0.92], sideTint: [0.98, 0.92, 0.9] });
const L = (P: LightPreset, sky: LookDef["sky"], sat: number, near: number, far: number, bounce: C3, sunDisc = false, shadowMin = 8, cardGain = 1.03): LookDef =>
  ({ light: P, sky, fog: [P.fog, near, far], sat, bounce, sunAz: P.az, sunEl: P.el, sunDisc, near: 0.03, shadowMin, cardGain });
// sunDisc: ON in the park (THE SUN DISC must be in frame at least once: frame 0 (flipped) + C4follow), OFF in the closed rooms.
export const LOOKS: Record<Look, LookDef> = {
  golden: L(golden, goldenSky, 1.1, 45, 650, [0.14, 0.1, 0.06], true, 6),
  cinema: L(cinema, roomSky, 1.08, 30, 200, [0.13, 0.08, 0.07], false, 8),
  dusk: L(dusk, roomSky, 1.0, 30, 200, [0.06, 0.07, 0.12], false, 8),
  lamplit: L(lamplit, roomSky, 1.08, 30, 200, [0.14, 0.09, 0.05], false, 8),
};
