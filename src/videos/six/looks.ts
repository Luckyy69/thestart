// "Foot Six" per-look light rigs (OWNER: agent a, sets + looks). RULE 3: a low sun, long shadows, blue shade, haze; the light CHANGES
// when the story turns, with a VISIBLE cause. Sun azimuths are CAMERA-RELATIVE (bridge/lights.ts): 0 = ahead (backlight), +90 = screen
// right, 180 = behind the camera; world.ts freezes the sun per shot from the shot's mean view direction (SUN_FROM: 4 uses shot 1's view).
// Every sun is PINNED TO A WORLD BEARING and its camera-relative az is SOLVED from the owner shot's mean view.
// Skies: 5 stops c[i] at elevation e[i] deg, ON-SCREEN colours. lit / shade / lift are linear multipliers for the world two-tone
// (bridge/shade.ts TONE); charTint / sideTint / charShade tint the character cards (CHAR).
//
// The colour arc (LEAD FIRST PASS (copied from smell's home / hall / flood / hq): tune all three to RULE 3):
//   "room"   THE ROOM (1, 3 to 463, 4): the low golden sun (bearing 345, el 7) slanting in through the window on BEAN's LEFT (screen-right)
//            UNDER the half-drawn blind: a warm low strip across him + the floor, long shadows toward screen-left + the lens, BLUE SHADE
//            everywhere the strip does not reach, haze + motes in the strip, the warm table lamp; faces warm + clean. FOLLOW (4) = exactly the
//            hook's look (THE LOOP).
//   "flood"  THE TURN (3, ramp 463-482) + THE TWIST: the blind is UP: the low gold sun FLOODS the whole room from the window (same az / el as
//            "room": only colour + strength change, so no shadow swings), warm haze + motes everywhere in the beam, the shade stays a touch blue.
//   "brain"  THE BRAIN (2): the low sun through the two eye windows behind the puppeteer (bearing 262, el 9: a backlight + long shadows toward
//            the lens), feathered beams + haze, a warm hanging bulb + the stage footlights, soft pink-blue shade.
// SUN GROUPS (equal az inside each, so ramps + shared suns never swing a shadow): room (room + flood), brain.
import { LIGHTS, LightPreset } from "../bridge/lights";
import { Look, SHOTS, V3, camAt, ROOM_SUN_BEARING, ROOM_SUN_EL, BRAIN_SUN_BEARING, BRAIN_SUN_EL } from "./story";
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
const homeSky = { c: ["#ffd08a", "#ffc07a", "#ffae72", "#f09a86", "#8aa0d8"], e: [0, 3.5, 10, 24, 55] };
const brainSky = { c: ["#ffc890", "#ffb482", "#f09482", "#a890d8", "#7088d8"], e: [0, 3.5, 10, 24, 55] };

// ---- the suns: pinned to WORLD bearings ----
export type SunKey = "room" | "brain";
/** WORLD sun bearings per sun group (deg, atan2(z, x) of the horizontal vector TOWARD the sun) + elevations (deg). 270 = -z, 90 = +z, 180 = -x. */
export const SUN_BEARING: Record<SunKey, number> = { room: ROOM_SUN_BEARING, brain: BRAIN_SUN_BEARING };
export const SUN_EL: Record<SunKey, number> = { room: ROOM_SUN_EL, brain: BRAIN_SUN_EL };
/** unit WORLD direction the light TRAVELS in (from the sun into the scene) for a sun group */
export const sunTravel = (key: SunKey): V3 => {
  const b = (SUN_BEARING[key] * Math.PI) / 180, e = (SUN_EL[key] * Math.PI) / 180;
  return [-Math.cos(b) * Math.cos(e), -Math.sin(e), -Math.sin(b) * Math.cos(e)];
};
const KEY_OF: Record<Look, SunKey> = { room: "room", flood: "room", brain: "brain" };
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
const SUN_RM = sunOf(1, "room"), SUN_BR = sunOf(2, "brain");
// THE ROOM: the low warm sun under the half-drawn blind (a warm strip + rim), warm bounce on faces, BLUE shade, haze
const room = mk(goldP, { ...SUN_RM, lit: [1.95, 1.5, 1.05], shade: [0.44, 0.52, 0.94], lift: [0.06, 0.07, 0.14], term: 0.06, lambert: 0.35, sideK: 0.86,
  charTint: [0.98, 0.97, 0.97], sideTint: [0.84, 0.9, 1.1], charShade: 0.9, charGrad: 0.05, sunCol: "#ffc070", sunI: 3.2, sky: "#8aa4ec", ground: "#6a5a5a", hemiI: 0.8,
  fog: "#e8d0b8", actorShadow: true, bias: -0.0005, normalBias: 0.025 });
// THE TURN + THE TWIST: the blind is up, the low gold sun floods in
// (QA fix B12) warm but with CONTRAST: deeper, bluer shade + less lift / sky fill (it read as milky overexposure)
const flood = mk(room, { lit: [2.35, 1.72, 1.08], shade: [0.76, 0.64, 0.74], lift: [0.11, 0.08, 0.07], sunCol: "#ffc070", sunI: 4.5, hemiI: 0.9, sky: "#e8b8a0",
  fog: "#f0d0a8", sideTint: [1.04, 0.94, 0.86], charTint: [1.04, 0.98, 0.9] });
// THE BRAIN: the low sun through the eye windows (backlight), a warm bulb + footlights, soft pink-blue shade
const brain = mk(room, { ...SUN_BR, lit: [1.9, 1.6, 1.4], shade: [0.62, 0.56, 0.86], lift: [0.12, 0.08, 0.12], sunCol: "#ffd8a0", sunI: 3.2, sky: "#e8b8d8", ground: "#a85a6a",
  hemiI: 1.0, fog: "#f0c8d0" });
const L = (P: LightPreset, sky: LookDef["sky"], sat: number, near: number, far: number, bounce: C3, sunDisc = false, shadowMin = 8, cardGain = 1.03): LookDef =>
  ({ light: P, sky, fog: [P.fog, near, far], sat, bounce, sunAz: P.az, sunEl: P.el, sunDisc, near: 0.03, shadowMin, cardGain });
// sunDisc: ON: the walls hide it (depth-tested) except through the window (room / flood) / the eye windows (brain): never in the watermark
// corner, never right behind a head (no halo crown), never under the hook text 0-75.
export const LOOKS: Record<Look, LookDef> = {
  room: L(room, homeSky, 1.06, 30, 200, [0.2, 0.15, 0.1], true, 6),
  flood: L(flood, homeSky, 1.16, 30, 240, [0.16, 0.1, 0.05], true, 6),
  brain: L(brain, brainSky, 1.06, 30, 200, [0.2, 0.12, 0.14], false, 6),   // (the visible sun is sets_brain's disc in the right eye)
};
