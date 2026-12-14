// "Body Alarm" per-look light rigs (OWNER: agent a, sets + looks). RULE 3: pre-dawn blue shade, then a LOW GOLDEN SUNRISE with long shadows
// and haze; the light CHANGES when the story turns, with a VISIBLE cause. Sun azimuths are CAMERA-RELATIVE (bridge/lights.ts): 0 = ahead
// (backlight), +90 = screen right, 180 = behind the camera; world.ts freezes the sun per shot from the shot's mean view direction (SUN_FROM:
// 3, 5 use shot 1's view; 4 uses shot 2's). Every sun is PINNED TO A WORLD BEARING and its camera-relative az is SOLVED from the owner shot.
// Skies: 5 stops c[i] at elevation e[i] deg, ON-SCREEN colours. lit / shade / lift are linear multipliers for the world two-tone
// (bridge/shade.ts TONE); charTint / sideTint / charShade tint the character cards (CHAR).
//
// The colour arc (LEAD FIRST PASS (derived from name's golden / rehearse / spot rigs): tune all five to RULE 3):
//   "predawn"  THE BEDROOM before dawn (1, 5 = THE LOOP): a DEEP BLUE room: the cool sky-glow through the window behind the bed is the key (a
//              soft blue backlight + rim on BEAN, low), deep blue shade, a low cool fill; the bedside CLOCK's warm amber face is the one warm
//              source (lightfx: a small warm pool on his face + the quilt edge); the window a dark blue sky with a peach horizon band + a far
//              streetlamp. Faces READABLE (cardGain up, a little fill), never murky; the white clock face + "5:59" pop.
//   "night"    THE BRAIN NIGHT SHIFT (2 to 373): a cool blue-dark control room, the warm glows of the dial, the hormone tank, the bubbles, a cosy
//              lamp (lightfx); the eye windows shut (blinds down).
//   "dawn"     THE TURN (2 from 373-381): the blinds SNAP UP: the LOW GOLDEN SUNRISE floods in through both eye windows (bearing 272, el 6: a
//              warm backlight, long warm feathered beams + haze across the floor, warm rims on the worker), the blue shade stays in the corners.
//   "sunrise"  THE SURPRISE (3): the bedroom at sunrise: THE SUN DISC low in the window behind the bed (ROOM_SUN 270 / 4), long golden shadows
//              across the quilt + floor, haze + motes, warm rims, blue shade on the fronts.
//   "dry"      NO HORMONE (4): the blinds blasted open: flat, glary, slightly washed-out daylight, the cosy lamp + the tank glow OFF, a cool cast:
//              an empty, dead feel (still readable).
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
const predawnSky = { c: ["#ffb890", "#c890a8", "#5a5aa0", "#2a3a78", "#141e4a"], e: [0, 3, 9, 22, 55] };
const goldenSky = { c: ["#ffd890", "#ffc07a", "#ffa878", "#e898a0", "#7a98e0"], e: [0, 3.5, 10, 24, 55] };
const nightSky = { c: ["#e8a890", "#7a6aa8", "#3a3a80", "#1e2858", "#101838"], e: [0, 3, 9, 22, 55] };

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
const KEY_OF: Record<Look, SunKey> = { predawn: "room", sunrise: "room", night: "brain", dawn: "brain", dry: "brain" };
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
// Every bedroom shot freezes its sun from SHOT 1's mean view (story SUN_FROM 3, 5 -> 1); the brain shots from SHOT 2's (4 -> 2): one az = one
// WORLD bearing per place (no swings at the cuts; the night -> dawn ramp only changes colour + strength + the fill).
const SUN_RM = sunOf(1, "room"), SUN_BR = sunOf(2, "brain");
// THE BEDROOM at SUNRISE: a warm low BACKLIGHT through the window + rims, warm bounce on faces, BLUE shade, haze
const sunrise = mk(goldP, { ...SUN_RM, lit: [2.1, 1.6, 1.05], shade: [0.42, 0.46, 0.74], lift: [0.05, 0.05, 0.1], term: 0.06, lambert: 0.35, sideK: 0.86,
  charTint: [1.0, 0.97, 0.95], sideTint: [0.86, 0.92, 1.08], charShade: 0.9, charGrad: 0.05, sunCol: "#ffb070", sunI: 3.6, sky: "#9aa8e0", ground: "#6a4a3a", hemiI: 0.8,
  fog: "#f0c0a0", actorShadow: true, bias: -0.0005, normalBias: 0.025 });
// THE BEDROOM BEFORE DAWN: the cool sky-glow through the window = a soft blue key; deep blue shade; faces kept readable
const predawn = mk(sunrise, { lit: [0.8, 0.9, 1.35], shade: [0.3, 0.36, 0.7], lift: [0.06, 0.07, 0.14], sunCol: "#9ab0ff", sunI: 1.4, sky: "#5a6ab8", ground: "#2a2a48",
  hemiI: 0.8, fog: "#2a3468", charTint: [0.92, 0.95, 1.1], sideTint: [0.85, 0.9, 1.12] });
// THE BRAIN NIGHT SHIFT: blue-dark, warm practical glows (lightfx)
const night = mk(predawn, { ...SUN_BR, lit: [0.85, 0.85, 1.2], shade: [0.34, 0.36, 0.66], lift: [0.07, 0.07, 0.13], sunCol: "#a8b8ff", sunI: 1.0, sky: "#6a70b8", ground: "#3a2a40",
  hemiI: 0.85, fog: "#2e3460" });
// THE TURN: the golden sunrise floods in through the eye windows
const dawn = mk(sunrise, { ...SUN_BR, lit: [2.0, 1.55, 1.1], shade: [0.66, 0.54, 0.66], lift: [0.1, 0.07, 0.06], sunCol: "#ffb878", sunI: 3.4, sky: "#c8b0d8", ground: "#6a4a3a",
  hemiI: 0.95, fog: "#e0b8a0" });
// NO HORMONE: flat glary daylight, the practicals off, a cool cast
const dry = mk(dawn, { lit: [1.6, 1.55, 1.5], shade: [0.55, 0.58, 0.72], lift: [0.1, 0.1, 0.12], sunCol: "#fff0d8", sunI: 2.4, hemiI: 1.05, fog: "#d8d8e0", charTint: [0.98, 0.98, 1.02] });
const L = (P: LightPreset, sky: LookDef["sky"], sat: number, near: number, far: number, bounce: C3, sunDisc = false, shadowMin = 8, cardGain = 1.03): LookDef =>
  ({ light: P, sky, fog: [P.fog, near, far], sat, bounce, sunAz: P.az, sunEl: P.el, sunDisc, near: 0.03, shadowMin, cardGain });
// sunDisc: OFF everywhere: the sets PAINT the visible sun (sets_bedroom ROOM_SUN_P: inside the bedroom window from C3surprise; sets_brain
// BRAIN_SUN_P: inside the RIGHT eye window from C2window) and the sky through the openings (opaque sky cards), so the disc always sits in
// its window whatever the frozen world sun does.
export const LOOKS: Record<Look, LookDef> = {
  predawn: L(predawn, predawnSky, 1.06, 20, 160, [0.05, 0.05, 0.1], false, 6, 1.12),
  night: L(night, nightSky, 1.06, 20, 160, [0.06, 0.05, 0.1], false, 6, 1.1),
  dawn: L(dawn, goldenSky, 1.1, 30, 200, [0.3, 0.18, 0.06], false, 6),
  sunrise: L(sunrise, goldenSky, 1.1, 40, 260, [0.3, 0.17, 0.05], false, 6),
  dry: L(dry, goldenSky, 0.92, 30, 200, [0.1, 0.1, 0.1], false, 6),
};
