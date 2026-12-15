// "Dreams" per-look light rigs (OWNER: agent a, sets + looks). RULE 3: a LOW SUN, long shadows, blue shade, haze; the light CHANGES when
// the story turns, with a VISIBLE cause. Sun azimuths are CAMERA-RELATIVE (bridge/lights.ts): 0 = ahead (backlight), +90 = screen right,
// 180 = behind the camera; world.ts freezes the key per shot from the shot's mean view direction (SUN_FROM: 3 uses shot 1's view). Every key
// is PINNED TO A WORLD BEARING and its camera-relative az is SOLVED from the owner shot's mean view.
// Skies: 5 stops c[i] at elevation e[i] deg, ON-SCREEN colours (in the bedroom only the WINDOW shows the sky). lit / shade / lift are linear
// multipliers for the world two-tone (bridge/shade.ts TONE); charTint / sideTint / charShade tint the character cards (CHAR).
// THE DISCS (world.ts): sunDisc / moonDisc = 0..1 alphas, discAz / discEl = THE SUN DISC's camera-relative direction, moonAz / moonEl = THE
// MOON DISC's. They blend through LOOK_RAMPS (THE TIME-LAPSES: the moon drops out of the window, the sun rises into it, and back).
//
// The colour arc (LEAD FIRST PASS: tune all four to RULE 3):
//   "night"  THE BEDROOM at night (frame 0 = THE LOOP): cool MOONLIGHT through the window (the key = the moon, BED_MOON_BEARING / EL), a
//            readable soft blue (NEVER black: faces warm enough to read), the night-light's warm accent, THE MOON DISC in the window, a
//            deep-blue window sky with a lighter horizon band; the dream bubbles glow softly.
//   "dawn"   THE BEDROOM in the morning: a LOW warm sun through the window (BED_SUN_BEARING / EL: from the back = warm rims + long golden
//            shadows across the quilt + the floor toward the lens), BLUE SHADE, warm haze + motes; THE SUN DISC in the window.
//   "house"  THE DREAM CINEMA before the show (245-252): the house lights UP: a warm cosy sconce key (CN_KEY_*), plum walls, a blank cream
//            screen, the projector dark.
//   "show"   THE DREAM CINEMA during the show (252-262 ramp -> held): the house lights DOWN, the SCREEN's warm glow the key (SHOW_KEY_*, from
//            the screen wall toward the lens), a cool violet shade, the projector lamp's warm accent; the labels ("SAVE", "ON" / "OFF", "REC",
//            "SAVED DREAMS") + the crew's faces stay clean + readable (never murky).
import { LIGHTS, LightPreset } from "../bridge/lights";
import { Look, SHOTS, V3, camAt, BED_SUN_BEARING, BED_SUN_EL, BED_MOON_BEARING, BED_MOON_EL, CN_KEY_BEARING, CN_KEY_EL, SHOW_KEY_BEARING, SHOW_KEY_EL } from "./story";
type C3 = [number, number, number];
export type LookDef = {
  light: LightPreset; sky: { c: string[]; e: number[] }; fog: [string, number, number]; sat: number; bounce: C3;
  sunAz: number; sunEl: number; near: number; shadowMin: number;
  /** THE SUN DISC alpha 0..1 + its camera-relative direction (deg) */
  sunDisc: number; discAz: number; discEl: number;
  /** THE MOON DISC alpha 0..1 + its camera-relative direction (deg) */
  moonDisc: number; moonAz: number; moonEl: number;
  /** character-card gain (bridge/cardshade CARD_K.uGain): 1.03 by default */
  cardGain: number;
};
const goldP = LIGHTS.golden;
const mk = (base: LightPreset, o: Partial<LightPreset>): LightPreset => ({ ...base, ...o });

// ---- skies (on-screen colours, elevation stops in degrees; seen only through the bedroom window) ----
const nightSky = { c: ["#4a5aa8", "#3a4a98", "#2e3c84", "#243070", "#1a2458"], e: [0, 3.5, 10, 24, 55] };
const dawnSky = { c: ["#ffb070", "#ffc890", "#f4b8a8", "#c8b0d8", "#8aa0e0"], e: [0, 3.5, 10, 24, 55] };
const roomSky = { c: ["#d8b080", "#d8b080", "#c8a070", "#b08a60", "#907050"], e: [0, 3.5, 10, 24, 55] };   // never seen (a closed room)

// ---- the keys: pinned to WORLD bearings ----
export type SunKey = "moon" | "sun" | "house" | "show";
/** WORLD bearings per key (deg, atan2(z, x) of the horizontal vector TOWARD the light) + elevations (deg). 270 = -z, 90 = +z, 180 = -x. */
export const SUN_BEARING: Record<SunKey, number> = { moon: BED_MOON_BEARING, sun: BED_SUN_BEARING, house: CN_KEY_BEARING, show: SHOW_KEY_BEARING };
export const SUN_EL: Record<SunKey, number> = { moon: BED_MOON_EL, sun: BED_SUN_EL, house: CN_KEY_EL, show: SHOW_KEY_EL };
/** unit WORLD direction the light TRAVELS in (from the light into the scene) for a key */
export const sunTravel = (key: SunKey): V3 => {
  const b = (SUN_BEARING[key] * Math.PI) / 180, e = (SUN_EL[key] * Math.PI) / 180;
  return [-Math.cos(b) * Math.cos(e), -Math.sin(e), -Math.sin(b) * Math.cos(e)];
};
const KEY_OF: Record<Look, SunKey> = { night: "moon", dawn: "sun", house: "house", show: "show" };
/** the key of a shot (by its look) */
export const sunKeyOf = (id: number): SunKey => KEY_OF[SHOTS[id - 1].look];
/** the camera-relative az that puts shot id's frozen light on a world bearing (same sampling as world.ts relDir) */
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
// Both bedroom shots freeze their key from SHOT 1's mean view (story SUN_FROM 3 -> 1): one az = one WORLD bearing (no swing at the loop).
const MOON = sunOf(1, "moon"), SUN = sunOf(1, "sun"), HOUSE = sunOf(2, "house"), SHOW = sunOf(2, "show");
// THE BEDROOM at dawn: a warm low back light + rims, warm bounce on faces, BLUE shade, warm haze
const dawn = mk(goldP, { ...SUN, lit: [2.1, 1.6, 1.05], shade: [0.58, 0.5, 0.66], lift: [0.09, 0.06, 0.08], term: 0.06, lambert: 0.35, sideK: 0.86,
  charTint: [1.0, 0.97, 0.95], sideTint: [0.86, 0.92, 1.08], charShade: 0.9, charGrad: 0.05, sunCol: "#ffb070", sunI: 3.4, sky: "#9aa8e0", ground: "#6a5a4a", hemiI: 0.85,
  fog: "#f0c0a0", actorShadow: true, bias: -0.0005, normalBias: 0.025 });
// THE BEDROOM at night: cool moonlight (readable, never black), soft blue shade
const night = mk(dawn, { ...MOON, lit: [1.0, 1.1, 1.5], shade: [0.34, 0.38, 0.62], lift: [0.07, 0.07, 0.12], sunCol: "#b8c8ff", sunI: 1.8, sky: "#8a98e0", ground: "#3a3a6a",
  hemiI: 0.95, fog: "#3a4a8a", charTint: [0.94, 0.96, 1.04], sideTint: [0.9, 0.93, 1.08] });
// THE DREAM CINEMA, house lights up: a warm sconce key, plum shade
const house = mk(dawn, { ...HOUSE, lit: [1.9, 1.5, 1.15], shade: [0.5, 0.36, 0.5], lift: [0.08, 0.05, 0.07], sunCol: "#ffd090", sunI: 2.6, sky: "#ffc8a8", ground: "#7a3a4a",
  hemiI: 1.0, fog: "#a85a6a", charTint: [1.0, 0.97, 0.95], sideTint: [0.95, 0.9, 1.0] });
// THE DREAM CINEMA during the show: the screen's warm glow from the back, cool violet shade, the house dim (readable)
const show = mk(house, { ...SHOW, lit: [1.7, 1.5, 1.3], shade: [0.36, 0.34, 0.58], lift: [0.06, 0.05, 0.09], sunCol: "#fff0d0", sunI: 2.4, sky: "#c8c0ff", ground: "#3a2a5a",
  hemiI: 0.85, fog: "#4a3a6a", charTint: [0.98, 0.97, 1.0], sideTint: [0.92, 0.92, 1.06] });
type Discs = Pick<LookDef, "sunDisc" | "discAz" | "discEl" | "moonDisc" | "moonAz" | "moonEl">;
/** the discs per look: night = the moon in the window (the sun below the sill); dawn = the sun in the window (the moon gone below the sill);
 *  the cinema has none */
const D_NIGHT: Discs = { sunDisc: 0, discAz: SUN.az, discEl: -8, moonDisc: 0, moonAz: MOON.az, moonEl: MOON.el };
const D_DAWN: Discs = { sunDisc: 0, discAz: SUN.az, discEl: SUN.el, moonDisc: 0, moonAz: MOON.az, moonEl: -8 };
const D_NONE: Discs = { sunDisc: 0, discAz: 0, discEl: 0, moonDisc: 0, moonAz: 0, moonEl: 0 };
const L = (P: LightPreset, sky: LookDef["sky"], sat: number, near: number, far: number, bounce: C3, discs: Discs, shadowMin = 8, cardGain = 1.03): LookDef =>
  ({ light: P, sky, fog: [P.fog, near, far], sat, bounce, sunAz: P.az, sunEl: P.el, ...discs, near: 0.03, shadowMin, cardGain });
export const LOOKS: Record<Look, LookDef> = {
  night: L(night, nightSky, 1.05, 30, 200, [0.06, 0.07, 0.12], D_NIGHT, 6),
  dawn: L(dawn, dawnSky, 1.1, 30, 200, [0.14, 0.1, 0.06], D_DAWN, 6),
  house: L(house, roomSky, 1.08, 30, 200, [0.14, 0.1, 0.06], D_NONE, 8),
  show: L(show, roomSky, 1.05, 30, 200, [0.1, 0.08, 0.12], D_NONE, 8),
};
