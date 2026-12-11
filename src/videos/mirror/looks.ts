// "Mirror Eyes" per-look light rigs (OWNER: agent a, sets + looks). RULE 3: a low sun, long shadows, blue shade, haze; the light CHANGES
// when the story turns, with a VISIBLE cause. Sun azimuths are CAMERA-RELATIVE (bridge/lights.ts): 0 = ahead (backlight), +90 = screen
// right, 180 = behind the camera; world.ts freezes the sun per shot from the shot's mean view direction (SUN_FROM: 2, 4, 5, 6 use shot 1's
// view). Every sun is PINNED TO A WORLD BEARING and its camera-relative az is SOLVED from the owner shot's mean view.
// Skies: 5 stops c[i] at elevation e[i] deg, ON-SCREEN colours (interiors only see them through windows / the fog colour). lit / shade / lift
// are linear multipliers for the world two-tone (bridge/shade.ts TONE); charTint / sideTint / charShade tint the character cards (CHAR).
//
// The colour arc (LEAD FIRST PASS: tune all three to RULE 3):
//   "bath"       THE BATHROOM (1, 2, 4, 5, 6): the late low sun through the FROSTED WINDOW behind BEAN (a warm backlight + rim from the
//                mirror-cam, long shadows toward the mirror), the warm VANITY BULBS as his face fill (clean, warm, never murky), blue shade
//                in the corners + the tub, a soft steam haze. FOLLOW (6) = exactly the hook's look (THE LOOP).
//   "booth"      THE BOOTH (3 to 644): the low sun through the porthole (warm, screen-left) + console lamps; cool blue shade; a little dim.
//   "projector"  THE TURN (3, ramp 644-662): the projector lamp BURSTS on: a warm amber flood from screen-left-front (same az / el as booth:
//                only colour + strength change, so no shadow swings), the shade warms, a soft haze in the beam.
// SUN GROUPS (equal az inside each, so ramps + shared suns never swing a shadow): bath, booth (booth + projector).
import { LIGHTS, LightPreset } from "../bridge/lights";
import { Look, SHOTS, V3, camAt, BATH_SUN_BEARING, BATH_SUN_EL, BOOTH_SUN_BEARING, BOOTH_SUN_EL } from "./story";
type C3 = [number, number, number];
export type LookDef = {
  light: LightPreset; sky: { c: string[]; e: number[] }; fog: [string, number, number]; sat: number; bounce: C3;
  sunAz: number; sunEl: number; sunDisc: boolean; near: number; shadowMin: number;
  /** character-card gain (bridge/cardshade CARD_K.uGain): 1.03 by default */
  cardGain: number;
};
const goldP = LIGHTS.golden;
const mk = (base: LightPreset, o: Partial<LightPreset>): LightPreset => ({ ...base, ...o });

// ---- skies (on-screen colours, elevation stops in degrees; interiors only see them through windows / the fog colour) ----
const goldSky = { c: ["#ffcc7a", "#ffbe70", "#ffae6a", "#ff9c6c", "#f08876"], e: [0, 3.5, 10, 24, 55] };
const boothSky = { c: ["#ffc878", "#ffb07a", "#f8a8a0", "#a8a8e0", "#6a80d0"], e: [0, 3.5, 10, 24, 55] };
const projSky = { c: ["#ffd890", "#ffc070", "#f0a060", "#c08070", "#8a6070"], e: [0, 3.5, 10, 24, 55] };

// ---- the suns: pinned to WORLD bearings ----
export type SunKey = "bath" | "booth";
/** WORLD sun bearings per sun group (deg, atan2(z, x) of the horizontal vector TOWARD the sun) + elevations (deg). 270 = -z, 90 = +z, 180 = -x. */
export const SUN_BEARING: Record<SunKey, number> = { bath: BATH_SUN_BEARING, booth: BOOTH_SUN_BEARING };
export const SUN_EL: Record<SunKey, number> = { bath: BATH_SUN_EL, booth: BOOTH_SUN_EL };
/** unit WORLD direction the light TRAVELS in (from the sun into the scene) for a sun group */
export const sunTravel = (key: SunKey): V3 => {
  const b = (SUN_BEARING[key] * Math.PI) / 180, e = (SUN_EL[key] * Math.PI) / 180;
  return [-Math.cos(b) * Math.cos(e), -Math.sin(e), -Math.sin(b) * Math.cos(e)];
};
const KEY_OF: Record<Look, SunKey> = { bath: "bath", booth: "booth", projector: "booth" };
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
const SUN_BA = sunOf(1, "bath"), SUN_BO = sunOf(3, "booth");
// THE BATHROOM: the low warm window sun behind him (backlight + rim), the warm bulbs on his face, blue shade, steam haze
const bath = mk(goldP, { ...SUN_BA, lit: [2.1, 1.7, 1.25], shade: [0.6, 0.64, 0.98], lift: [0.08, 0.08, 0.13], term: 0.06, lambert: 0.35, sideK: 0.86,
  charTint: [1.0, 0.98, 0.95], sideTint: [0.86, 0.9, 1.08], charShade: 0.9, charGrad: 0.05, sunCol: "#ffc070", sunI: 4.0, sky: "#a8c0f0", ground: "#6a5a4a", hemiI: 0.85,
  fog: "#f4dcc0", actorShadow: true, bias: -0.0005, normalBias: 0.025 });
// THE BOOTH: the porthole sun + console lamps, cool blue shade, a little dim
const booth = mk(bath, { ...SUN_BO, lit: [1.9, 1.5, 1.2], shade: [0.5, 0.52, 0.95], lift: [0.06, 0.06, 0.12], sunCol: "#ffb070", sunI: 3.4, hemiI: 0.7, sky: "#9aa8e8",
  ground: "#4a3a4a", fog: "#a8a0c8" });
// THE TURN: the projector lamp floods the booth warm amber
const projector = mk(booth, { lit: [2.35, 1.8, 1.2], shade: [0.62, 0.52, 0.7], lift: [0.1, 0.08, 0.08], sunCol: "#ffd090", sunI: 4.4, hemiI: 0.85, sky: "#e8b890",
  fog: "#e8c0a0", sideTint: [1.0, 0.94, 0.95] });
const L = (P: LightPreset, sky: LookDef["sky"], sat: number, near: number, far: number, bounce: C3, sunDisc = false, shadowMin = 8, cardGain = 1.03): LookDef =>
  ({ light: P, sky, fog: [P.fog, near, far], sat, bounce, sunAz: P.az, sunEl: P.el, sunDisc, near: 0.03, shadowMin, cardGain });
// sunDisc: OFF everywhere (interiors show their sources as set pieces + lightfx).
export const LOOKS: Record<Look, LookDef> = {
  bath: L(bath, goldSky, 1.08, 14, 80, [0.2, 0.14, 0.09], false, 6),
  booth: L(booth, boothSky, 1.05, 10, 60, [0.16, 0.1, 0.1], false, 6),
  projector: L(projector, projSky, 1.1, 10, 60, [0.24, 0.14, 0.07], false, 6),
};
