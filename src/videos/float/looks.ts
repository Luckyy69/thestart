// "Floating Arm" per-look light rigs (OWNER: agent a, sets + looks). RULE 3: a low sun, long shadows, blue shade, haze; the light CHANGES
// when the story turns, with a VISIBLE cause. Sun azimuths are CAMERA-RELATIVE (bridge/lights.ts): 0 = ahead (backlight), +90 = screen
// right, 180 = behind the camera; world.ts freezes the sun per shot from the shot's mean view direction (SUN_FROM: 3, 5, 7 use shot 1's view,
// 4 uses 2's). Every sun is PINNED TO A WORLD BEARING and its camera-relative az is SOLVED from the owner shot's mean view.
// Skies: 5 stops c[i] at elevation e[i] deg, ON-SCREEN colours (interiors only see them through windows / the fog colour). lit / shade / lift
// are linear multipliers for the world two-tone (bridge/shade.ts TONE); charTint / sideTint / charShade tint the character cards (CHAR).
//
// The colour arc (LEAD FIRST PASS: tune all four to RULE 3):
//   "hall"    THE HALLWAY (1, 3, 5 to 900, 7): the late-afternoon low sun through the window (behind-left: long shadows toward screen-right +
//             the camera), blue shade in the corners + the next room, the warm floor lamp + sconce as fill. BEAN's face warm + clean (never
//             murky). FOLLOW (7) = exactly the hook's look (THE LOOP).
//   "sunset"  THE TURN (5, ramp 900-916): the lamp dies (its warm fill gone), the window sun turns DEEP ORANGE + lower-feeling (same az / el:
//             only colour + strength change, so no shadow swings), the shade goes deep blue, a warm haze in the sun beam.
//   "brain"   THE CONTROL ROOM (2, 4): the low sun through the porthole (screen-left, warm) + the console lamps; the shoulder bay below in
//             BLUE SHADE + haze, lit by its warm work lamp.
//   "gala"    THE AUCTION (6, THE MEME): the chandelier's warm gold key from above-front, deep red shadows, a punchy saturated look.
// SUN GROUPS (equal az inside each, so ramps + shared suns never swing a shadow): hall (hall + sunset), brain, auction (gala).
import { LIGHTS, LightPreset } from "../bridge/lights";
import { Look, SHOTS, V3, camAt, SUN_BEARING as SB, SUN_EL_GOLD } from "./story";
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
const sunsetSky = { c: ["#ff7a2a", "#ff6a3a", "#e8505a", "#8a4a9a", "#3a3a8a"], e: [0, 3.5, 10, 24, 55] };
const warmSky = { c: ["#ffc878", "#ffb07a", "#f8a8a0", "#a8a8e0", "#6a80d0"], e: [0, 3.5, 10, 24, 55] };
const galaSky = { c: ["#ffc860", "#e8904a", "#a8402a", "#5a1a1a", "#2a0a0a"], e: [0, 3.5, 10, 24, 55] };

// ---- the suns: pinned to WORLD bearings ----
export type SunKey = "hall" | "brain" | "auction";
/** WORLD sun bearings per sun group (deg, atan2(z, x) of the horizontal vector TOWARD the sun) + elevations (deg). 270 = -z, 90 = +z, 180 = -x. */
// (sets a) the hall sun sits just BEHIND-LEFT of the hallway (bearing 186, el 13: the story pair 225 / 11 put every visible patch off the
// floor): it rakes through the French window at the hall's far-left end along the floor (long shadows toward screen-right) and glows at the
// left edge of THE WINDOW (WIN_L). The control room's porthole sun crosses the balcony into the bay; the auction "sun" = the chandelier key.
export const SUN_BEARING: Record<SunKey, number> = { hall: 186, brain: 232, auction: 70 };
export const SUN_EL: Record<SunKey, number> = { hall: 13, brain: 30, auction: 48 };
void SB; void SUN_EL_GOLD;
/** unit WORLD direction the light TRAVELS in (from the sun into the scene) for a sun group */
export const sunTravel = (key: SunKey): V3 => {
  const b = (SUN_BEARING[key] * Math.PI) / 180, e = (SUN_EL[key] * Math.PI) / 180;
  return [-Math.cos(b) * Math.cos(e), -Math.sin(e), -Math.sin(b) * Math.cos(e)];
};
const KEY_OF: Record<Look, SunKey> = { hall: "hall", sunset: "hall", brain: "brain", gala: "auction" };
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
const SUN_H = sunOf(1, "hall"), SUN_B = sunOf(2, "brain"), SUN_A = sunOf(6, "auction");
// THE HALLWAY: the low warm window sun, long shadows, blue shade; faces warm + clean
const hall = mk(goldP, { ...SUN_H, lit: [2.1, 1.7, 1.2], shade: [0.6, 0.62, 0.95], lift: [0.07, 0.07, 0.12], term: 0.06, lambert: 0.35, sideK: 0.86,
  charTint: [1.0, 0.98, 0.95], sideTint: [0.86, 0.9, 1.08], charShade: 0.9, charGrad: 0.05, sunCol: "#ffc070", sunI: 4.0, sky: "#a8b8f0", ground: "#6a4a3a", hemiI: 0.8,
  fog: "#f6d0a8", actorShadow: true, bias: -0.0005, normalBias: 0.025 });
// THE TURN: the lamp off, a deep orange sunset through the window, deep blue shade
const sunset = mk(hall, { lit: [2.3, 1.35, 0.8], shade: [0.42, 0.42, 0.9], lift: [0.05, 0.04, 0.1], sunCol: "#ff8a3a", sunI: 4.6, hemiI: 0.55, sky: "#6a5ab8", fog: "#e88a6a",
  sideTint: [0.8, 0.82, 1.15] });
// THE CONTROL ROOM: the porthole sun + console lamps, the bay in blue shade
const brain = mk(hall, { ...SUN_B, lit: [2.05, 1.55, 1.2], shade: [0.55, 0.55, 0.95], sunCol: "#ffa870", sunI: 3.8, fog: "#e8a8b0", ground: "#6a3a4a", sky: "#b8a8e8" });
// THE AUCTION: the chandelier's warm gold key, deep red shade, saturated
const gala = mk(hall, { ...SUN_A, lit: [2.3, 1.8, 1.25], shade: [0.55, 0.36, 0.5], lift: [0.08, 0.05, 0.06], sunCol: "#ffd890", sunI: 4.6, hemiI: 0.75, sky: "#ffc880",
  ground: "#5a1a1a", fog: "#5a2a1a", sideTint: [1.05, 0.9, 0.95] });
const L = (P: LightPreset, sky: LookDef["sky"], sat: number, near: number, far: number, bounce: C3, sunDisc = false, shadowMin = 8, cardGain = 1.03): LookDef =>
  ({ light: P, sky, fog: [P.fog, near, far], sat, bounce, sunAz: P.az, sunEl: P.el, sunDisc, near: 0.03, shadowMin, cardGain });
// sunDisc: OFF everywhere (interiors show their sources as set pieces + lightfx).
export const LOOKS: Record<Look, LookDef> = {
  hall: L(hall, goldSky, 1.08, 14, 80, [0.2, 0.13, 0.07], false, 6),
  sunset: L(sunset, sunsetSky, 1.12, 14, 80, [0.22, 0.1, 0.05], false, 6),
  brain: L(brain, warmSky, 1.06, 10, 60, [0.2, 0.1, 0.08], false, 6),
  gala: L(gala, galaSky, 1.14, 14, 80, [0.22, 0.1, 0.06], false, 6),
};
