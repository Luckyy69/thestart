// "Phantom Buzz" per-look light rigs (OWNER: agent a, sets + looks). RULE 3: a low sun, long shadows, blue shade, haze; the light CHANGES
// when the story turns, with a VISIBLE cause. Sun azimuths are CAMERA-RELATIVE (bridge/lights.ts): 0 = ahead (backlight), +90 = screen right,
// 180 = behind the camera; world.ts freezes the sun per shot from the shot's mean view direction (SUN_FROM: 3, 4 use shot 1's view).
// Every sun is PINNED TO A WORLD BEARING and its camera-relative az is SOLVED from the owner shot's mean view.
// Skies: 5 stops c[i] at elevation e[i] deg, ON-SCREEN colours. lit / shade / lift are linear multipliers for the world two-tone
// (bridge/shade.ts TONE); charTint / sideTint / charShade tint the character cards (CHAR).
//
// The colour arc (LEAD FIRST PASS (derived from earworm's sunny / head rigs): tune all three to RULE 3):
//   "golden"  THE BUS STOP (1, 3 to 387, 4 from 686 = THE LOOP): the LOW golden-hour sun at the far end of the street (bearing 284, el 5:
//             a BACKLIGHT a little right of the vanishing point): warm rims on every bean + the shelter edges, LONG shadows toward the lens,
//             BLUE SHADE on the fronts, haze down the street + motes; THE SUN DISC visible (world sunDisc ON: C1queue + C3turn); faces warm
//             + clean (a warm bounce off the pavement); the yellow buzz lines must pop against the walls (keep the shade a touch blue).
//   "dusk"    THE TURN (3, ramp 387-405) + THE PEAK + FOLLOW (4 to 662): THE CLOUD has swallowed the sun (world dims the disc: cloudAt):
//             the sun's key drops to a faint gold rim, the scene goes cool BLUE dusk; THE STREETLAMP's warm pool (lightfx) + THE PHONE's
//             cold blue glow on BEAN's face (lightfx, from below) are the new keys; the sky deepens violet-blue with a gold-lit cloud rim.
//             Faces must stay readable (cardGain + the lamp + the phone glow); no milky veil.
//   "ctrl"    THE MESSAGE CONTROL ROOM (2): the monitors' cool cyan glow + a warm hanging bulb + the low sun through the two eye windows behind
//             (bearing 270, el 8: a backlight), soft teal-violet shade; from the slam (330) the "NEW MESSAGE?" lamp's red-orange flash
//             (lightfx) washes the room.
// SUN GROUPS (equal az inside each, so ramps + shared suns never swing a shadow): stop (golden + dusk), ctrl.
import { LIGHTS, LightPreset } from "../bridge/lights";
import { Look, SHOTS, V3, camAt, STOP_SUN_BEARING, STOP_SUN_EL, HEAD_SUN_BEARING, HEAD_SUN_EL } from "./story";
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
const goldenSky = { c: ["#ffd890", "#ffc07a", "#ffa878", "#e898a0", "#7a98e0"], e: [0, 3.5, 10, 24, 55] };
const duskSky = { c: ["#e8a8a0", "#b890b8", "#8a80c0", "#5a64b0", "#2e3a80"], e: [0, 3.5, 10, 24, 55] };
const ctrlSky = { c: ["#ffc890", "#ffb482", "#f09482", "#c890c8", "#8a88d8"], e: [0, 3.5, 10, 24, 55] };

// ---- the suns: pinned to WORLD bearings ----
export type SunKey = "stop" | "ctrl";
/** WORLD sun bearings per sun group (deg, atan2(z, x) of the horizontal vector TOWARD the sun) + elevations (deg). 270 = -z, 90 = +z, 180 = -x. */
export const SUN_BEARING: Record<SunKey, number> = { stop: STOP_SUN_BEARING, ctrl: HEAD_SUN_BEARING };
export const SUN_EL: Record<SunKey, number> = { stop: STOP_SUN_EL, ctrl: HEAD_SUN_EL };
/** unit WORLD direction the light TRAVELS in (from the sun into the scene) for a sun group */
export const sunTravel = (key: SunKey): V3 => {
  const b = (SUN_BEARING[key] * Math.PI) / 180, e = (SUN_EL[key] * Math.PI) / 180;
  return [-Math.cos(b) * Math.cos(e), -Math.sin(e), -Math.sin(b) * Math.cos(e)];
};
const KEY_OF: Record<Look, SunKey> = { golden: "stop", dusk: "stop", ctrl: "ctrl" };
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
// Every bus-stop shot freezes its sun from SHOT 1's mean view (story SUN_FROM 3, 4 -> 1), so one az = one WORLD bearing in all of them (no
// swings at the cuts; the golden <-> dusk ramps only change colour + strength + the fill).
const SUN_ST = sunOf(1, "stop"), SUN_CT = sunOf(2, "ctrl");
// THE BUS STOP at golden hour: a warm low BACKLIGHT + rims, warm bounce on faces, BLUE shade, haze
const golden = mk(goldP, { ...SUN_ST, lit: [2.15, 1.6, 1.0], shade: [0.38, 0.44, 0.84], lift: [0.05, 0.05, 0.1], term: 0.06, lambert: 0.35, sideK: 0.86,
  charTint: [1.0, 0.97, 0.95], sideTint: [0.86, 0.92, 1.08], charShade: 0.9, charGrad: 0.05, sunCol: "#ffb070", sunI: 3.6, sky: "#9aa8e0", ground: "#6a5a5a", hemiI: 0.8,
  fog: "#f0c0a0", actorShadow: true, bias: -0.0005, normalBias: 0.025 });
// DUSK: the cloud over the sun: a faint gold key, a cool blue fill (the lamp + the phone glow are lightfx)
const dusk = mk(golden, { lit: [0.8, 0.76, 0.98], shade: [0.34, 0.4, 0.82], lift: [0.06, 0.07, 0.15], sunCol: "#ffc890", sunI: 0.45, sky: "#7a88d0", ground: "#3a3a5a",
  hemiI: 1.0, charTint: [0.88, 0.93, 1.1], sideTint: [0.82, 0.9, 1.15], fog: "#7a80b8" });
// THE CONTROL ROOM: the low sun through the eye windows (backlight), the monitors + bulb (lightfx), soft teal-violet shade
const ctrl = mk(golden, { ...SUN_CT, lit: [1.9, 1.5, 1.3], shade: [0.5, 0.56, 0.86], lift: [0.08, 0.09, 0.12], sunCol: "#ffd0a0", sunI: 3.0, sky: "#a8c8e0", ground: "#5a4a6a",
  hemiI: 0.95, fog: "#a8b8d8", charTint: [1.0, 0.97, 0.98], sideTint: [0.9, 0.95, 1.08] });
const L = (P: LightPreset, sky: LookDef["sky"], sat: number, near: number, far: number, bounce: C3, sunDisc = false, shadowMin = 8, cardGain = 1.03): LookDef =>
  ({ light: P, sky, fog: [P.fog, near, far], sat, bounce, sunAz: P.az, sunEl: P.el, sunDisc, near: 0.03, shadowMin, cardGain });
// sunDisc: ON at the bus stop (THE SUN DISC must be in frame at least once: C1queue + C3turn; world dims it under the cloud), OFF in the
// control room (the set paints its own sun in the eye-window view).
export const LOOKS: Record<Look, LookDef> = {
  golden: L(golden, goldenSky, 1.1, 40, 260, [0.14, 0.09, 0.06], true, 6),
  dusk: L(dusk, duskSky, 1.06, 30, 220, [0.06, 0.07, 0.12], true, 6, 1.08),
  ctrl: L(ctrl, ctrlSky, 1.08, 30, 200, [0.12, 0.1, 0.14], false, 6),
};
