// "Name Gone" per-look light rigs (OWNER: agent a, sets + looks). RULE 3: a low sun, long shadows, blue shade, haze; the light CHANGES
// when the story turns, with a VISIBLE cause. Sun azimuths are CAMERA-RELATIVE (bridge/lights.ts): 0 = ahead (backlight), +90 = screen right,
// 180 = behind the camera; world.ts freezes the sun per shot from the shot's mean view direction (SUN_FROM: 3, 4 use shot 1's view).
// Every sun is PINNED TO A WORLD BEARING and its camera-relative az is SOLVED from the owner shot's mean view.
// Skies: 5 stops c[i] at elevation e[i] deg, ON-SCREEN colours. lit / shade / lift are linear multipliers for the world two-tone
// (bridge/shade.ts TONE); charTint / sideTint / charShade tint the character cards (CHAR).
//
// The colour arc (LEAD FIRST PASS (derived from buzz's golden / ctrl rigs): tune all four to RULE 3):
//   "golden"   THE PARTY (1, 3, 5 = THE LOOP): the LOW golden-hour sun over the back fence (bearing 268, el 5: a BACKLIGHT, in C1hook
//              framed BETWEEN BEAN's and Sam's heads): warm rims on both beans, LONG shadows toward the lens, BLUE SHADE on their fronts,
//              haze over the lawn + motes; THE SUN DISC visible (world sunDisc ON); faces warm + clean (a warm bounce off the lawn); the
//              string lights a faint warm sparkle; the white bubbles + the yellow "?" must pop against the hedge (keep the shade a touch blue).
//   "rehearse" THE REHEARSAL ROOM (2 to 391): warm + busy backstage: the dressing MIRROR's round bulbs (a warm glow on the worker), the
//              hanging WORK LAMP's pool, the low sun through the two eye windows (bearing 270, el 8: a backlight + haze), soft plum shade.
//   "spot"     THE TURN (2 from 391-399): the work lamp is OFF: the room drops into COOL BLUE DARK (low fill, the sun key a faint rim through
//              the eye windows); THE SPOTLIGHT's warm feathered cone + pool on the UNREAD tray (lightfx) is the new key; the mirror bulbs dim
//              to an ember. Faces stay readable (cardGain + a little fill); no milky veil.
//   "saved"    SAVED (4): the work lamp back ON + a warm triumphant fill, the spot on the cabinet at 0.6, the sun through the eye windows.
import { LIGHTS, LightPreset } from "../bridge/lights";
import { Look, SHOTS, V3, camAt, YARD_SUN_BEARING, YARD_SUN_EL, HEAD_SUN_BEARING, HEAD_SUN_EL } from "./story";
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
const goldenSky = { c: ["#ffa060", "#ff8a5c", "#ec7a74", "#d07ea8", "#6a86d8"], e: [0, 3.5, 10, 24, 55] };
const headSky = { c: ["#ffc890", "#ffb482", "#f09482", "#c890c8", "#8a88d8"], e: [0, 3.5, 10, 24, 55] };

// ---- the suns: pinned to WORLD bearings ----
export type SunKey = "yard" | "head";
/** WORLD sun bearings per sun group (deg, atan2(z, x) of the horizontal vector TOWARD the sun) + elevations (deg). 270 = -z, 90 = +z, 180 = -x. */
export const SUN_BEARING: Record<SunKey, number> = { yard: YARD_SUN_BEARING, head: HEAD_SUN_BEARING };
export const SUN_EL: Record<SunKey, number> = { yard: YARD_SUN_EL, head: HEAD_SUN_EL };
/** unit WORLD direction the light TRAVELS in (from the sun into the scene) for a sun group */
export const sunTravel = (key: SunKey): V3 => {
  const b = (SUN_BEARING[key] * Math.PI) / 180, e = (SUN_EL[key] * Math.PI) / 180;
  return [-Math.cos(b) * Math.cos(e), -Math.sin(e), -Math.sin(b) * Math.cos(e)];
};
const KEY_OF: Record<Look, SunKey> = { golden: "yard", rehearse: "head", spot: "head", saved: "head" };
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
// Every party shot freezes its sun from SHOT 1's mean view (story SUN_FROM 3, 5 -> 1); the head shots from SHOT 2's (4 -> 2): one az = one
// WORLD bearing per place (no swings at the cuts; the rehearse -> spot ramp only changes colour + strength + the fill).
const SUN_YD = sunOf(1, "yard"), SUN_HD = sunOf(2, "head");
// THE PARTY at golden hour: a warm low BACKLIGHT + rims, warm bounce on faces, BLUE shade, haze
const golden = mk(goldP, { ...SUN_YD, lit: [2.1, 1.6, 1.05], shade: [0.42, 0.46, 0.74], lift: [0.05, 0.05, 0.1], term: 0.06, lambert: 0.35, sideK: 0.86,
  charTint: [1.0, 0.97, 0.95], sideTint: [0.86, 0.92, 1.08], charShade: 0.9, charGrad: 0.05, sunCol: "#ffb070", sunI: 3.6, sky: "#9aa8e0", ground: "#5a6a4a", hemiI: 0.8,
  fog: "#f0c0a0", actorShadow: true, bias: -0.0005, normalBias: 0.025 });
// THE REHEARSAL ROOM: the low sun through the eye windows (backlight), the mirror bulbs + the work lamp (lightfx), soft plum shade
const rehearse = mk(golden, { ...SUN_HD, lit: [1.9, 1.5, 1.25], shade: [0.52, 0.5, 0.8], lift: [0.09, 0.08, 0.11], sunCol: "#ffd0a0", sunI: 3.0, sky: "#c8b0d8", ground: "#6a4a5a",
  hemiI: 0.95, fog: "#c8a8c0", charTint: [1.0, 0.97, 0.96], sideTint: [0.92, 0.94, 1.06] });
// THE TURN: the work lamp OFF: a cool blue dark, a faint sun rim; the spotlight (lightfx) is the key
const spot = mk(rehearse, { lit: [0.62, 0.62, 0.9], shade: [0.17, 0.21, 0.48], lift: [0.03, 0.04, 0.1], sunCol: "#ffc890", sunI: 0.8, sky: "#4a58a8", ground: "#1e1a38",
  hemiI: 0.5, fog: "#2a2a5a", charTint: [0.9, 0.93, 1.08], sideTint: [0.85, 0.9, 1.12] });
// SAVED: the work lamp back ON + a warm triumphant fill
const saved = mk(rehearse, { lit: [2.0, 1.6, 1.2], lift: [0.1, 0.09, 0.1], sunI: 3.2, hemiI: 1.0 });
const L = (P: LightPreset, sky: LookDef["sky"], sat: number, near: number, far: number, bounce: C3, sunDisc = false, shadowMin = 8, cardGain = 1.03): LookDef =>
  ({ light: P, sky, fog: [P.fog, near, far], sat, bounce, sunAz: P.az, sunEl: P.el, sunDisc, near: 0.03, shadowMin, cardGain });
// sunDisc: ON at the party (THE SUN DISC must be in frame at least once: C1hook + C1sam), OFF in the head (the set paints its own sun in the
// eye-window view).
export const LOOKS: Record<Look, LookDef> = {
  golden: L(golden, goldenSky, 1.1, 40, 260, [0.14, 0.1, 0.06], true, 6),
  rehearse: L(rehearse, headSky, 1.08, 30, 200, [0.13, 0.09, 0.1], false, 6),
  spot: L(spot, headSky, 1.04, 20, 160, [0.05, 0.05, 0.1], false, 6, 1.1),
  saved: L(saved, headSky, 1.1, 30, 200, [0.14, 0.1, 0.08], false, 6),
};
