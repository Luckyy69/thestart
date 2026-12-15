// "Hotel" per-look light rigs (OWNER: agent a, sets + looks). RULE 3: a LOW SUN, long shadows, blue shade, haze; the light CHANGES when
// the story turns, with a VISIBLE cause. Sun azimuths are CAMERA-RELATIVE (bridge/lights.ts): 0 = ahead (backlight), +90 = screen right,
// 180 = behind the camera; world.ts freezes the key per shot from the shot's mean view direction (SUN_FROM: 3 uses shot 1's view). Every key
// is PINNED TO A WORLD BEARING and its camera-relative az is SOLVED from the owner shot's mean view.
// Skies: 5 stops c[i] at elevation e[i] deg, ON-SCREEN colours (in the hotel room only the WINDOW shows the sky; the brain house stands
// under an open night sky). lit / shade / lift are linear multipliers for the world two-tone (bridge/shade.ts TONE); charTint / sideTint /
// charShade tint the character cards (CHAR).
// THE DISCS (world.ts): sunDisc / moonDisc = 0..1 alphas, discAz / discEl = THE SUN DISC's camera-relative direction, moonAz / moonEl = THE
// MOON DISC's. The hotel window paints its OWN discs (sets_room discAt: inside the pane from every room camera, sinking / rising behind the
// city towers in THE TIME-LAPSES) and the brain house paints its own small moon (sets_brain), so world's disc sprites stay 0 in every look.
//
// The colour arc (LEAD FIRST PASS = the dreams rigs renamed: tune all four to RULE 3):
//   "dusk"   THE HOTEL ROOM at check-in (frame 0 = THE LOOP): a LOW warm SUNSET through the window (ROOM_SUN_BEARING / EL: from the back =
//            warm rims + long golden shadows across the duvet + the carpet toward the lens), BLUE SHADE, warm haze + motes, THE SUN DISC
//            sinking over the city IN the window, the city's windows lit, the bedside lamp's warm accent. Never murky: BEAN's face reads.
//   "night"  THE HOTEL ROOM at night (122-244, 472-646): cool MOONLIGHT through the window (ROOM_MOON_BEARING / EL) + the warm city glow, a
//            readable soft blue (NEVER black: faces warm enough to read), the bedside lamp low + warm, THE MOON DISC in the window.
//   "dark"   THE BRAIN HOUSE before the lamp (244-252): a starry night outside, both rooms a dim readable blue (cool starlight from the
//            open front, BH_DARK_*), only Righty's tiny night-light warm. Never black.
//   "watch"  THE BRAIN HOUSE on night watch (252-262 ramp -> held): Lefty's DESK LAMP the warm key in the LEFT room (BH_WATCH_*, from the
//            lamp's side), the headlamp's soft warm glow; the RIGHT room stays the cool dark blue (only the night-light): the split must read
//            (the "LEFT" plate + Lefty's face + "WAKE UP" clean + readable).
import { LIGHTS, LightPreset } from "../bridge/lights";
import { Look, SHOTS, V3, camAt, ROOM_SUN_BEARING, ROOM_SUN_EL, ROOM_MOON_BEARING, ROOM_MOON_EL, BH_DARK_BEARING, BH_DARK_EL, BH_WATCH_BEARING, BH_WATCH_EL } from "./story";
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

// ---- skies (on-screen colours, elevation stops in degrees; the hotel window + the brain house's open night sky) ----
const nightSky = { c: ["#4a5aa8", "#3a4a98", "#2e3c84", "#243070", "#1a2458"], e: [0, 3.5, 10, 24, 55] };
const duskSky = { c: ["#ff9a5a", "#ffb878", "#f0a0a0", "#9a88c8", "#4a5aa8"], e: [0, 3.5, 10, 24, 55] };
const starSky = { c: ["#3a4a8a", "#2e3c7a", "#243068", "#1c2658", "#141c44"], e: [0, 3.5, 10, 24, 55] };   // the brain house's night sky (stars are sets')

// ---- the keys: pinned to WORLD bearings ----
export type SunKey = "moon" | "sun" | "dark" | "watch";
/** WORLD bearings per key (deg, atan2(z, x) of the horizontal vector TOWARD the light) + elevations (deg). 270 = -z, 90 = +z, 180 = -x. */
export const SUN_BEARING: Record<SunKey, number> = { moon: ROOM_MOON_BEARING, sun: ROOM_SUN_BEARING, dark: BH_DARK_BEARING, watch: BH_WATCH_BEARING };
export const SUN_EL: Record<SunKey, number> = { moon: ROOM_MOON_EL, sun: ROOM_SUN_EL, dark: BH_DARK_EL, watch: BH_WATCH_EL };
/** unit WORLD direction the light TRAVELS in (from the light into the scene) for a key */
export const sunTravel = (key: SunKey): V3 => {
  const b = (SUN_BEARING[key] * Math.PI) / 180, e = (SUN_EL[key] * Math.PI) / 180;
  return [-Math.cos(b) * Math.cos(e), -Math.sin(e), -Math.sin(b) * Math.cos(e)];
};
const KEY_OF: Record<Look, SunKey> = { night: "moon", dusk: "sun", dark: "dark", watch: "watch" };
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
// Both room shots freeze their key from SHOT 1's mean view (story SUN_FROM 3 -> 1): one az = one WORLD bearing (no swing at the loop).
const MOON = sunOf(1, "moon"), SUN = sunOf(1, "sun"), DARK = sunOf(2, "dark"), WATCH = sunOf(2, "watch");
// THE HOTEL ROOM at dusk: a warm low sunset back light + rims, warm bounce on faces, BLUE shade, warm haze
const dusk = mk(goldP, { ...SUN, lit: [2.1, 1.6, 1.05], shade: [0.58, 0.5, 0.66], lift: [0.09, 0.06, 0.08], term: 0.06, lambert: 0.35, sideK: 0.86,
  charTint: [1.0, 0.97, 0.95], sideTint: [0.86, 0.92, 1.08], charShade: 0.9, charGrad: 0.05, sunCol: "#ffb070", sunI: 3.4, sky: "#9aa8e0", ground: "#6a5a4a", hemiI: 0.85,
  fog: "#f0c0a0", actorShadow: true, bias: -0.0005, normalBias: 0.025 });
// THE HOTEL ROOM at night: cool moonlight (readable, never black), soft blue shade
const night = mk(dusk, { ...MOON, lit: [1.0, 1.1, 1.5], shade: [0.34, 0.38, 0.62], lift: [0.07, 0.07, 0.12], sunCol: "#b8c8ff", sunI: 1.8, sky: "#8a98e0", ground: "#3a3a6a",
  hemiI: 0.95, fog: "#3a4a8a", charTint: [0.94, 0.96, 1.04], sideTint: [0.9, 0.93, 1.08] });
// THE BRAIN HOUSE before the lamp: a cool dim starlight key, blue shade (readable, never black)
const dark = mk(night, { ...DARK, lit: [0.55, 0.6, 0.9], shade: [0.32, 0.36, 0.6], lift: [0.07, 0.07, 0.12], sunCol: "#b0c0ff", sunI: 1.6, sky: "#8090d8", ground: "#2a3a5a",
  hemiI: 0.95, fog: "#2a3a6a", charTint: [0.94, 0.96, 1.04], sideTint: [0.9, 0.93, 1.08] });
// THE BRAIN HOUSE on night watch: Lefty's desk lamp the warm key (the right room stays cool: lightfx + sets keep it dark), blue shade
const watch = mk(dark, { ...WATCH, lit: [1.7, 1.5, 1.3], shade: [0.36, 0.34, 0.58], lift: [0.06, 0.05, 0.09], sunCol: "#fff0d0", sunI: 2.4, sky: "#c8c0ff", ground: "#3a2a5a",
  hemiI: 0.85, fog: "#4a3a6a", charTint: [0.98, 0.97, 1.0], sideTint: [0.92, 0.92, 1.06] });
type Discs = Pick<LookDef, "sunDisc" | "discAz" | "discEl" | "moonDisc" | "moonAz" | "moonEl">;
/** the discs per look (LEAD PLACEHOLDER: the inherited bedroom paints its own window discs, so world's sprites stay 0): night = the moon,
 *  dusk = the sun; the brain house none (agent a may add a moon over the knoll: never behind a face or a plate) */
const D_NIGHT: Discs = { sunDisc: 0, discAz: SUN.az, discEl: -8, moonDisc: 0, moonAz: MOON.az, moonEl: MOON.el };
const D_DUSK: Discs = { sunDisc: 0, discAz: SUN.az, discEl: SUN.el, moonDisc: 0, moonAz: MOON.az, moonEl: -8 };
const D_NONE: Discs = { sunDisc: 0, discAz: 0, discEl: 0, moonDisc: 0, moonAz: 0, moonEl: 0 };
const L = (P: LightPreset, sky: LookDef["sky"], sat: number, near: number, far: number, bounce: C3, discs: Discs, shadowMin = 8, cardGain = 1.03): LookDef =>
  ({ light: P, sky, fog: [P.fog, near, far], sat, bounce, sunAz: P.az, sunEl: P.el, ...discs, near: 0.03, shadowMin, cardGain });
export const LOOKS: Record<Look, LookDef> = {
  dusk: L(dusk, duskSky, 1.1, 30, 200, [0.14, 0.1, 0.06], D_DUSK, 6),
  night: L(night, nightSky, 1.05, 30, 200, [0.06, 0.07, 0.12], D_NIGHT, 6),
  dark: L(dark, starSky, 1.05, 30, 200, [0.06, 0.07, 0.12], D_NONE, 8),
  watch: L(watch, starSky, 1.08, 30, 200, [0.14, 0.1, 0.06], D_NONE, 8),
};
