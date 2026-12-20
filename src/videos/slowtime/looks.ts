// "Slowtime" per-look light rigs (OWNER: agent a, sets + looks). RULE 3: golden hour in THE PARK, a LOW SUN DISC over the far skyline a
// little left of centre (behind BEAN), long shadows across the lawn toward the lens, blue shade under the trees + bushes, haze; the light
// CHANGES when the story turns, with a VISIBLE cause ("Now the weird part" 259: a big soft round CLOUD drifts over the sun (we see it cover
// the disc, a bright silver rim) -> the park drops into a cool BLUE SHADE 262-280; THE LOOP: the cloud drifts off 726-746, gold floods back
// 728-750).
// Sun azimuths are CAMERA-RELATIVE (bridge/lights.ts): 0 = ahead (backlight), +90 = screen right, 180 = behind the camera; world.ts freezes
// the key per shot from the shot's mean view direction (SUN_FROM: 2-4 use shot 1's view). Every key is PINNED TO A WORLD BEARING and its
// camera-relative az is SOLVED from the owner shot's mean view.
// Skies: 5 stops c[i] at elevation e[i] deg, ON-SCREEN colours (golden: a warm gold horizon -> peach -> clear blue; shade: a soft cool
// powder-blue sky with a pale lilac horizon, never dark). lit / shade / lift are linear multipliers for the world two-tone (bridge/shade.ts
// TONE); charTint / sideTint / charShade tint the cards.
// THE DISC: world's SUN DISC sprite is OFF in every look (sunDisc 0): sets_park paints THE SUN DISC over the skyline (sunDiscPt) and THE
// CLOUD over it.
// LEAD PLACEHOLDER (callname's looks re-pointed): agent a TUNES every look (faces bright, never murky):
//   "golden"  THE PARK at golden hour (frame 0 = THE LOOP; shots 1, 2, 3 to 262; shot 4 from 750): the LOW warm sun from behind BEAN over the
//             skyline (SL_SUN_*: warm rims on hair, LONG warm shadows across the lawn toward the lens), BLUE SHADE under the trees + bushes,
//             warm haze over the skyline.
//   "shade"   THE CLOUD over the sun (262-280 -> 728-750): a soft cool key from high up (SL_SHADE_*: soft shadows), a powder-blue sky fill,
//             the cloud's silver rim; bright: faces clearly lit, never dark, never grey-murky.
import { LIGHTS, LightPreset } from "../bridge/lights";
import { Look, SHOTS, V3, camAt, SL_SUN_BEARING, SL_SUN_EL, SL_SHADE_BEARING, SL_SHADE_EL } from "./story";
type C3 = [number, number, number];
export type LookDef = {
  light: LightPreset; sky: { c: string[]; e: number[] }; fog: [string, number, number]; sat: number; bounce: C3;
  sunAz: number; sunEl: number; near: number; shadowMin: number;
  /** world's SUN DISC sprite alpha 0..1 + its camera-relative direction (deg): OFF (sets_beach draws the disc) */
  sunDisc: number; discAz: number; discEl: number;
  /** character-card gain (bridge/cardshade CARD_K.uGain): 1.03 by default */
  cardGain: number;
};
const goldP = LIGHTS.golden;
const mk = (base: LightPreset, o: Partial<LightPreset>): LightPreset => ({ ...base, ...o });

// ---- skies (on-screen colours, elevation stops in degrees) ----
// golden: a warm gold horizon -> peach -> a clear warm-blue top
const goldSky = { c: ["#ffb052", "#ffc47a", "#ffbca0", "#a8b4f0", "#5e88e4"], e: [0, 3.2, 9, 22, 50] };
// shade: the cloud over the sun: a soft cool powder-blue sky with a pale lilac horizon (never dark): reads at once as "the light changed"
const shadeSky = { c: ["#dcd6f2", "#cad4f6", "#b2c6f2", "#98b2ec", "#7c9ae2"], e: [0, 3.2, 9, 22, 50] };

// ---- the keys: pinned to WORLD bearings ----
export type SunKey = "sun" | "shade";
/** WORLD bearings per key (deg, atan2(z, x) of the horizontal vector TOWARD the light) + elevations (deg). 270 = -z (over the skyline, behind BEAN). */
export const SUN_BEARING: Record<SunKey, number> = { sun: SL_SUN_BEARING, shade: SL_SHADE_BEARING };
export const SUN_EL: Record<SunKey, number> = { sun: SL_SUN_EL, shade: SL_SHADE_EL };
/** unit WORLD direction the light TRAVELS in (from the light into the scene) for a key */
export const sunTravel = (key: SunKey): V3 => {
  const b = (SUN_BEARING[key] * Math.PI) / 180, e = (SUN_EL[key] * Math.PI) / 180;
  return [-Math.cos(b) * Math.cos(e), -Math.sin(e), -Math.sin(b) * Math.cos(e)];
};
const KEY_OF: Record<Look, SunKey> = { golden: "sun", shade: "shade" };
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
const SUN = sunOf(1, "sun"), SHADE = sunOf(1, "shade");
// THE PARK at golden hour: a warm low back light from behind BEAN + rims, warm bounce on faces, BLUE shade, warm haze
const golden = mk(goldP, { ...SUN, lit: [2.1, 1.62, 1.08], shade: [0.62, 0.66, 0.88], lift: [0.11, 0.08, 0.07], term: 0.06, lambert: 0.35, sideK: 0.86,
  charTint: [1.0, 0.97, 0.95], sideTint: [0.86, 0.92, 1.08], charShade: 0.9, charGrad: 0.05, sunCol: "#ffb070", sunI: 3.3, sky: "#9ab0e8", ground: "#b8905a", hemiI: 0.9,
  fog: "#ffc8a0", actorShadow: true, bias: -0.0005, normalBias: 0.025 });
// SHADE: the cloud over the sun: a soft cool key from high up (soft shadows), a powder-blue sky fill, faces still bright (never dark)
const shadeL = mk(golden, { ...SHADE, lit: [1.25, 1.35, 1.55], shade: [0.62, 0.7, 0.98], lift: [0.1, 0.11, 0.15], sunCol: "#e8f0ff", sunI: 1.4, sky: "#a8c0f4", ground: "#5a7a6a",
  hemiI: 1.45, fog: "#b8c8ec", charTint: [0.98, 0.99, 1.03], sideTint: [0.9, 0.95, 1.1] });
type Discs = Pick<LookDef, "sunDisc" | "discAz" | "discEl">;
/** THE PARK's sun disc is painted by sets_park over the skyline, so world's sprite stays OFF in every look. discAz / discEl are kept
 *  for reference only. */
const D_SUN: Discs = { sunDisc: 0, discAz: azFor(1, SL_SUN_BEARING), discEl: SL_SUN_EL };
const L = (P: LightPreset, sky: LookDef["sky"], sat: number, near: number, far: number, bounce: C3, discs: Discs, shadowMin = 8, cardGain = 1.03): LookDef =>
  ({ light: P, sky, fog: [P.fog, near, far], sat, bounce, sunAz: P.az, sunEl: P.el, ...discs, near: 0.03, shadowMin, cardGain });
export const LOOKS: Record<Look, LookDef> = {
  golden: L(golden, goldSky, 1.1, 30, 330, [0.14, 0.1, 0.06], D_SUN, 6),
  shade: L(shadeL, shadeSky, 1.04, 30, 360, [0.08, 0.1, 0.13], D_SUN, 6),
};
