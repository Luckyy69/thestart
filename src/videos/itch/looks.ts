// "Contagious Itch" per-look light rigs (OWNER: agent a, sets + looks). RULE 3: a LOW SUN, long shadows, blue shade, haze; the light CHANGES
// when the story turns, with a VISIBLE cause. Sun azimuths are CAMERA-RELATIVE (bridge/lights.ts): 0 = ahead (backlight), +90 = screen right,
// 180 = behind the camera; world.ts freezes the sun per shot from the shot's mean view direction (SUN_FROM: 2, 4 use shot 1's view).
// Every sun is PINNED TO A WORLD BEARING and its camera-relative az is SOLVED from the owner shot's mean view.
// Skies: 5 stops c[i] at elevation e[i] deg, ON-SCREEN colours. lit / shade / lift are linear multipliers for the world two-tone
// (bridge/shade.ts TONE); charTint / sideTint / charShade tint the character cards (CHAR).
//
// The colour arc (LEAD FIRST PASS (derived from name's golden / rehearse / spot rigs): tune all three to RULE 3):
//   "golden"   THE PARK (1, 2, 4 = THE LOOP): the LOW golden-hour sun over the far trees (PARK_SUN_BEARING 288, el 5: a warm BACKLIGHT, in
//              C1bench framed BETWEEN BEAN's and the stranger's heads): warm rims on every bean, LONG shadows toward the lens, BLUE SHADE on
//              their fronts, haze over the lawn + motes; THE SUN DISC visible (world sunDisc ON); faces warm + clean (a warm bounce off the
//              path); the pink itch lines / ripples must pop against the green (keep the shade a touch blue, never magenta).
//   "hq"       ITCH HQ (3 to 445): warm + busy: the low sun through the two small eye windows (BRAIN_SUN 272 / 6: a backlight + haze), the
//              MONITOR's cool glow on the operator, the switchboard's warm-orange panels (+ its alarm pulse 378-445), soft plum shade.
//   "probe"    THE TURN (3 from 445-453): the INVESTIGATION LAMP swings down + clicks on: the room drops into COOL BLUE DARK (low fill, the
//              eye windows dim), THE LAMP's warm feathered cone + pool on the BODY SCAN chart + the detective (lightfx) is the new key; the
//              monitor + board dim to embers. Faces stay readable (cardGain + a little fill); no milky veil; the stamps' red must read.
import { LIGHTS, LightPreset } from "../bridge/lights";
import { Look, SHOTS, V3, camAt, PARK_SUN_BEARING, PARK_SUN_EL, BRAIN_SUN_BEARING, BRAIN_SUN_EL } from "./story";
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
const goldenSky = { c: ["#ffb868", "#ff9c62", "#f4866e", "#d886a0", "#7088d8"], e: [0, 3.5, 10, 24, 55] };
const headSky = { c: ["#ffc890", "#ffb482", "#f09482", "#c890c8", "#8a88d8"], e: [0, 3.5, 10, 24, 55] };

// ---- the suns: pinned to WORLD bearings ----
export type SunKey = "park" | "brain";
/** WORLD sun bearings per sun group (deg, atan2(z, x) of the horizontal vector TOWARD the sun) + elevations (deg). 270 = -z, 90 = +z, 180 = -x. */
export const SUN_BEARING: Record<SunKey, number> = { park: PARK_SUN_BEARING, brain: BRAIN_SUN_BEARING };
export const SUN_EL: Record<SunKey, number> = { park: PARK_SUN_EL, brain: BRAIN_SUN_EL };
/** unit WORLD direction the light TRAVELS in (from the sun into the scene) for a sun group */
export const sunTravel = (key: SunKey): V3 => {
  const b = (SUN_BEARING[key] * Math.PI) / 180, e = (SUN_EL[key] * Math.PI) / 180;
  return [-Math.cos(b) * Math.cos(e), -Math.sin(e), -Math.sin(b) * Math.cos(e)];
};
const KEY_OF: Record<Look, SunKey> = { golden: "park", hq: "brain", probe: "brain" };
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
// Every park shot freezes its sun from SHOT 1's mean view (story SUN_FROM 2, 4 -> 1): one az = one WORLD bearing (no swings at the cuts).
// ITCH HQ from shot 3's own view (the hq -> probe ramp only changes colour + strength + the fill).
const SUN_PK = sunOf(1, "park"), SUN_BR = sunOf(3, "brain");
// THE PARK at golden hour: a warm low BACKLIGHT + rims, warm bounce on faces, BLUE shade, haze
const golden = mk(goldP, { ...SUN_PK, lit: [2.1, 1.6, 1.05], shade: [0.42, 0.46, 0.74], lift: [0.05, 0.05, 0.1], term: 0.06, lambert: 0.35, sideK: 0.86,
  charTint: [1.0, 0.97, 0.95], sideTint: [0.86, 0.92, 1.08], charShade: 0.9, charGrad: 0.05, sunCol: "#ffb070", sunI: 3.6, sky: "#9aa8e0", ground: "#5a6a4a", hemiI: 0.8,
  fog: "#f0c0a0", actorShadow: true, bias: -0.0005, normalBias: 0.025 });
// ITCH HQ: the low sun through the eye windows (backlight), the monitor + switchboard glows (lightfx), soft plum shade
const hq = mk(golden, { ...SUN_BR, lit: [1.9, 1.5, 1.25], shade: [0.52, 0.5, 0.8], lift: [0.09, 0.08, 0.11], sunCol: "#ffd0a0", sunI: 3.0, sky: "#c8b0d8", ground: "#6a4a5a",
  hemiI: 0.95, fog: "#c8a8c0", charTint: [1.0, 0.97, 0.96], sideTint: [0.92, 0.94, 1.06] });
// THE TURN: the room drops to a cool blue dark, a faint sun rim; the investigation lamp (lightfx) is the key
const probe = mk(hq, { lit: [0.42, 0.45, 0.72], shade: [0.12, 0.15, 0.38], lift: [0.02, 0.03, 0.08], sunCol: "#ffc890", sunI: 0.5, sky: "#3a48a0", ground: "#14122a",
  hemiI: 0.4, fog: "#2a2a5a", charTint: [0.9, 0.93, 1.08], sideTint: [0.85, 0.9, 1.12] });
const L = (P: LightPreset, sky: LookDef["sky"], sat: number, near: number, far: number, bounce: C3, sunDisc = false, shadowMin = 8, cardGain = 1.03): LookDef =>
  ({ light: P, sky, fog: [P.fog, near, far], sat, bounce, sunAz: P.az, sunEl: P.el, sunDisc, near: 0.03, shadowMin, cardGain });
// sunDisc: ON in the park (THE SUN DISC must be in frame at least once: C1bench), OFF in ITCH HQ (the set paints its own sun in the
// eye-window view).
export const LOOKS: Record<Look, LookDef> = {
  golden: L(golden, goldenSky, 1.1, 40, 260, [0.14, 0.1, 0.06], true, 6),
  hq: L(hq, headSky, 1.08, 30, 200, [0.13, 0.09, 0.1], false, 6),
  probe: L(probe, headSky, 1.04, 20, 160, [0.05, 0.05, 0.1], false, 6, 1.1),
};
