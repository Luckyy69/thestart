// "Rainsmell" per-look light rigs (OWNER: agent a, sets + looks). RULE 3: golden hour in THE GARDEN, a LOW SUN DISC in the west a little
// left of centre (behind BEAN), long shadows across the dusty soil toward the lens, blue shade under the beds + the shed, warm haze over the
// valley, THE STORM BANK glowing on the right; the light CHANGES when the story turns, with a VISIBLE cause ("Now the weird part" 270: the
// storm bank's leading edge slides over the sun (we see it swallow the disc, a bright gold rim) + the first drops plop -> the garden turns a
// cool BLUE-VIOLET rain light 272-292, still bright + colourful; THE LOOP: the bank parts 766-792, gold floods back 768-792).
// Sun azimuths are CAMERA-RELATIVE (bridge/lights.ts): 0 = ahead (backlight), +90 = screen right, 180 = behind the camera; world.ts freezes
// the key per shot from the shot's mean view direction (SUN_FROM: 2-4 use shot 1's view). Every key is PINNED TO A WORLD BEARING and its
// camera-relative az is SOLVED from the owner shot's mean view.
// Skies: 5 stops c[i] at elevation e[i] deg, ON-SCREEN colours (golden: a warm gold horizon -> peach -> clear blue (the storm bank is sets'
// geometry over it); rain: a soft cool lavender-blue sky, never dark). lit / shade / lift are linear multipliers for the world two-tone
// (bridge/shade.ts TONE); charTint / sideTint / charShade tint the cards.
// THE DISC: world's SUN DISC sprite is OFF in every look (sunDisc 0): sets_garden paints THE SUN DISC (sunDiscPt) + THE STORM BANK over it.
// LEAD PLACEHOLDER (slowtime's looks re-pointed): agent a TUNES every look (faces bright, never murky):
//   "golden"  THE GARDEN at golden hour (frame 0 = THE LOOP; shots 1, 2, 3 to 272; shot 4 from 792): the LOW warm sun from behind BEAN in the
//             west (RN_SUN_*: warm rims on hair + PAL's hat brim, LONG warm shadows across the soil toward the lens), BLUE SHADE under the beds
//             + the shed, warm haze over the valley, the storm bank's gold-lit edges.
//   "rain"    THE BANK over the sun (272-292 -> 768-792): a soft cool key from high up (RN_RAIN_*: soft shadows), a lavender-blue sky fill;
//             bright + colourful: faces clearly lit, never dark, never grey-murky.
import { LIGHTS, LightPreset } from "../bridge/lights";
import { Look, SHOTS, V3, camAt, RN_SUN_BEARING, RN_SUN_EL, RN_RAIN_BEARING, RN_RAIN_EL } from "./story";
type C3 = [number, number, number];
export type LookDef = {
  light: LightPreset; sky: { c: string[]; e: number[] }; fog: [string, number, number]; sat: number; bounce: C3;
  sunAz: number; sunEl: number; near: number; shadowMin: number;
  /** world's SUN DISC sprite alpha 0..1 + its camera-relative direction (deg): OFF (sets_garden draws the disc) */
  sunDisc: number; discAz: number; discEl: number;
  /** character-card gain (bridge/cardshade CARD_K.uGain): 1.03 by default */
  cardGain: number;
};
const goldP = LIGHTS.golden;
const mk = (base: LightPreset, o: Partial<LightPreset>): LightPreset => ({ ...base, ...o });

// ---- skies (on-screen colours, elevation stops in degrees) ----
// golden: a warm gold horizon -> peach -> a clear warm-blue top
const goldSky = { c: ["#ffb052", "#ffc47a", "#ffbca0", "#a8b4f0", "#5e88e4"], e: [0, 3.2, 9, 22, 50] };
// rain: the bank over the sun: a soft cool lavender-blue sky (never dark): reads at once as "the light changed"
const rainSky = { c: ["#ccc6f2", "#b8bcf0", "#9eaaea", "#8494e0", "#6a7ad4"], e: [0, 3.2, 9, 22, 50] };

// ---- the keys: pinned to WORLD bearings ----
export type SunKey = "sun" | "rain";
/** WORLD bearings per key (deg, atan2(z, x) of the horizontal vector TOWARD the light) + elevations (deg). 270 = -z (over the skyline, behind BEAN). */
export const SUN_BEARING: Record<SunKey, number> = { sun: RN_SUN_BEARING, rain: RN_RAIN_BEARING };
export const SUN_EL: Record<SunKey, number> = { sun: RN_SUN_EL, rain: RN_RAIN_EL };
/** unit WORLD direction the light TRAVELS in (from the light into the scene) for a key */
export const sunTravel = (key: SunKey): V3 => {
  const b = (SUN_BEARING[key] * Math.PI) / 180, e = (SUN_EL[key] * Math.PI) / 180;
  return [-Math.cos(b) * Math.cos(e), -Math.sin(e), -Math.sin(b) * Math.cos(e)];
};
const KEY_OF: Record<Look, SunKey> = { golden: "sun", rain: "rain" };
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
// Every shot freezes its key from SHOT 1's mean view (story SUN_FROM 2, 3, 4 -> 1): one az = one WORLD bearing (no swing at the loop).
const SUN = sunOf(1, "sun"), RAIN = sunOf(1, "rain");
// THE GARDEN at golden hour: a warm low back light from behind BEAN + rims, warm bounce on faces, BLUE shade, warm haze
const golden = mk(goldP, { ...SUN, lit: [2.1, 1.62, 1.08], shade: [0.62, 0.66, 0.88], lift: [0.11, 0.08, 0.07], term: 0.06, lambert: 0.35, sideK: 0.86,
  charTint: [1.0, 0.97, 0.95], sideTint: [0.86, 0.92, 1.08], charShade: 0.9, charGrad: 0.05, sunCol: "#ffb070", sunI: 3.3, sky: "#9ab0e8", ground: "#b8905a", hemiI: 0.9,
  fog: "#ffc8a0", actorShadow: true, bias: -0.0005, normalBias: 0.025 });
// RAIN: the bank over the sun: a soft cool key from high up (soft shadows), a powder-blue sky fill, faces still bright (never dark)
const rainL = mk(golden, { ...RAIN, lit: [0.98, 1.08, 1.6], shade: [0.54, 0.6, 1.0], lift: [0.1, 0.11, 0.17], sunCol: "#d4dcff", sunI: 1.2, sky: "#a0b4f0", ground: "#6a6aa0",
  hemiI: 1.4, fog: "#aab6ec", charTint: [0.95, 0.98, 1.06], sideTint: [0.88, 0.94, 1.12], term: 0.2 });
type Discs = Pick<LookDef, "sunDisc" | "discAz" | "discEl">;
/** THE GARDEN's sun disc is painted by sets_garden, so world's sprite stays OFF in every look. discAz / discEl are kept
 *  for reference only. */
const D_SUN: Discs = { sunDisc: 0, discAz: azFor(1, RN_SUN_BEARING), discEl: RN_SUN_EL };
const L = (P: LightPreset, sky: LookDef["sky"], sat: number, near: number, far: number, bounce: C3, discs: Discs, shadowMin = 8, cardGain = 1.03): LookDef =>
  ({ light: P, sky, fog: [P.fog, near, far], sat, bounce, sunAz: P.az, sunEl: P.el, ...discs, near: 0.03, shadowMin, cardGain });
export const LOOKS: Record<Look, LookDef> = {
  golden: L(golden, goldSky, 1.1, 30, 330, [0.14, 0.1, 0.06], D_SUN, 6),
  rain: L(rainL, rainSky, 0.96, 30, 360, [0.08, 0.1, 0.15], D_SUN, 6),
};
