// "Brainwash" per-look light rigs (OWNER: agent a, sets + looks). RULE 3: a LOW SUN, long shadows, blue shade, haze; the light CHANGES
// when the story turns, with a VISIBLE cause. Sun azimuths are CAMERA-RELATIVE (bridge/lights.ts): 0 = ahead (backlight), +90 = screen right,
// 180 = behind the camera; world.ts freezes the key per shot from the shot's mean view direction (SUN_FROM: 4 + 5 use shot 1's view). Every
// key is PINNED TO A WORLD BEARING and its camera-relative az is SOLVED from the owner shot's mean view.
// Skies: 5 stops c[i] at elevation e[i] deg, ON-SCREEN colours (in the bedroom only the WINDOW shows the sky; the bath + cells are closed).
// lit / shade / lift are linear multipliers for the world two-tone (bridge/shade.ts TONE); charTint / sideTint / charShade tint the cards.
// THE DISCS: the bedroom window paints its OWN discs (sets_room discAt: story sunAt up / moon / morn), so world's sprites stay 0.
//
// The colour arc (agent a pass):
//   "dusk"    THE BEDROOM at dusk (frame 0 = THE LOOP): the LOW warm sun through the window behind the bed (BR_SUN_*: warm rims + long golden
//             window patches across the quilt toward the lens), BLUE SHADE, warm haze + motes, THE SUN DISC low IN the window. Both faces read.
//   "bath"    THE BATH (112-244): cosy warm wall lamps (BH_KEY_*), steamy warm haze, cream + mint tiles, the water a soft blue.
//   "wash"    THE BATH after THE LAMP BUTTON (240-252 ramp; 244-291): the cool aqua NIGHT-WASH glow takes over (the blue lamps + the glowing
//             water + rippling caustics), the warm lamps dim to a low ember. Readable, never murky.
//   "cells"   THE CELLS (291-515): the same cool night-wash blue from above-front (CE_KEY_*), the pastel cells glowing softly, aqua bounce
//             from the stream. Never dark.
//   "night"   THE BEDROOM at night (515-598): cool blue MOONLIGHT through the window (BR_MOON_*), THE MOON DISC in it, the alarm clock's
//             little warm glow, soft blue shade. Readable, never black.
//   "morning" THE BEDROOM next morning (598-770): a pale cool-gold MORNING sun (BR_MORN_*) higher in the window, bright soft fill (the meme
//             must read crisp), then THE LOOP ramp to "dusk" 770-800.
import { LIGHTS, LightPreset } from "../bridge/lights";
import { Look, SHOTS, V3, camAt, BR_SUN_BEARING, BR_MOON_BEARING, BR_MOON_EL, BR_MORN_BEARING, BR_MORN_EL, BH_KEY_BEARING, BH_KEY_EL, CE_KEY_BEARING, CE_KEY_EL } from "./story";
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

// ---- skies (on-screen colours, elevation stops in degrees; the bedroom window; the bath + cells never show their sky) ----
const duskSky = { c: ["#ffb060", "#ffc880", "#f8b8a0", "#b8a8d8", "#7a8ad0"], e: [0, 3.5, 10, 24, 55] };
const nightSky = { c: ["#4a5aa8", "#3a4a98", "#2e3c84", "#26347a", "#1e2a6a"], e: [0, 3.5, 10, 24, 55] };
const mornSky = { c: ["#fff0c8", "#ffe8c0", "#d8ecff", "#a8d8ff", "#86c0f0"], e: [0, 3.5, 10, 24, 55] };
const closedSky = { c: ["#2a3a5a", "#2a3a5a", "#2a3a5a", "#2a3a5a", "#2a3a5a"], e: [0, 3.5, 10, 24, 55] };

// ---- the keys: pinned to WORLD bearings ----
export type SunKey = "sun" | "moon" | "morn" | "bath" | "cells";
/** WORLD bearings per key (deg, atan2(z, x) of the horizontal vector TOWARD the light) + elevations (deg). 270 = -z, 90 = +z, 180 = -x. The
 *  dusk sun LIGHTS the room from EL_SUN_LIGHT (the painted disc stays LOW in the pane: at 4 deg the light would fly over the bed). */
const EL_SUN_LIGHT = 30;
export const SUN_BEARING: Record<SunKey, number> = { sun: BR_SUN_BEARING, moon: BR_MOON_BEARING, morn: BR_MORN_BEARING, bath: BH_KEY_BEARING, cells: CE_KEY_BEARING };
export const SUN_EL: Record<SunKey, number> = { sun: EL_SUN_LIGHT, moon: BR_MOON_EL + 20, morn: BR_MORN_EL + 14, bath: BH_KEY_EL, cells: CE_KEY_EL };
/** unit WORLD direction the light TRAVELS in (from the light into the scene) for a key */
export const sunTravel = (key: SunKey): V3 => {
  const b = (SUN_BEARING[key] * Math.PI) / 180, e = (SUN_EL[key] * Math.PI) / 180;
  return [-Math.cos(b) * Math.cos(e), -Math.sin(e), -Math.sin(b) * Math.cos(e)];
};
const KEY_OF: Record<Look, SunKey> = { dusk: "sun", night: "moon", morning: "morn", bath: "bath", wash: "bath", cells: "cells" };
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
// Every bedroom shot freezes its key from SHOT 1's mean view (story SUN_FROM 4, 5 -> 1): one az = one WORLD bearing (no swing at the loop).
const SUN = sunOf(1, "sun"), MOON = sunOf(1, "moon"), MORN = sunOf(1, "morn"), BHK = sunOf(2, "bath"), CEK = sunOf(3, "cells");
// THE BEDROOM at dusk: a warm low sun back light + rims, warm bounce on faces, BLUE shade, warm haze
const dusk = mk(goldP, { ...SUN, lit: [2.1, 1.6, 1.05], shade: [0.64, 0.54, 0.64], lift: [0.1, 0.065, 0.07], term: 0.06, lambert: 0.35, sideK: 0.86,
  charTint: [1.0, 0.97, 0.95], sideTint: [0.86, 0.92, 1.08], charShade: 0.9, charGrad: 0.05, sunCol: "#ffb070", sunI: 3.4, sky: "#9aa8e0", ground: "#6a5a4a", hemiI: 0.85,
  fog: "#f0c0a0", actorShadow: true, bias: -0.0005, normalBias: 0.025 });
// THE BEDROOM at night: cool moonlight, blue fill (readable, never black)
const night = mk(dusk, { ...MOON, lit: [1.16, 1.26, 1.62], shade: [0.42, 0.43, 0.64], lift: [0.08, 0.08, 0.13], sunCol: "#c8d8ff", sunI: 2.2, sky: "#8a98e0", ground: "#3a3a5a",
  hemiI: 1.0, fog: "#3a4a8a", charTint: [0.97, 0.98, 1.04], sideTint: [0.9, 0.94, 1.1] });
// THE BEDROOM next morning: pale cool-gold sun, bright soft fill
const morning = mk(dusk, { ...MORN, lit: [1.9, 1.75, 1.45], shade: [0.7, 0.68, 0.78], lift: [0.12, 0.11, 0.12], sunCol: "#fff0c8", sunI: 3.0, sky: "#b8d8ff", ground: "#8a7a6a",
  hemiI: 1.05, fog: "#e8f0ff", charTint: [1.0, 0.99, 0.98], sideTint: [0.94, 0.97, 1.04] });
// THE BATH: warm wall lamps, steamy
const bath = mk(dusk, { ...BHK, lit: [1.45, 1.27, 1.04], shade: [0.6, 0.55, 0.64], lift: [0.09, 0.07, 0.07], sunCol: "#ffe0a8", sunI: 2.6, sky: "#c8e0f0", ground: "#5a6a6a",
  hemiI: 1.0, fog: "#e8d8c8", charTint: [1.0, 0.98, 0.96], sideTint: [0.92, 0.96, 1.06] });
// THE BATH after the button: the cool aqua night-wash glow
const wash = mk(bath, { lit: [0.8, 1.0, 1.26], shade: [0.36, 0.46, 0.66], lift: [0.06, 0.1, 0.16], sunCol: "#a8e8ff", sunI: 2.2, sky: "#a8e0ff", ground: "#2a4a6a",
  fog: "#2a4a7a", charTint: [0.97, 1.0, 1.04], sideTint: [0.9, 0.96, 1.1] });
// THE CELLS: the same night-wash blue
const cells = mk(wash, { ...CEK, sunI: 2.3, hemiI: 1.05, fog: "#1e2a5a" });
type Discs = Pick<LookDef, "sunDisc" | "discAz" | "discEl" | "moonDisc" | "moonAz" | "moonEl">;
/** the discs per look (world's sprites stay 0: the bedroom window paints its own discs; the bath + cells show no sky) */
const D_NONE: Discs = { sunDisc: 0, discAz: 0, discEl: 0, moonDisc: 0, moonAz: 0, moonEl: 0 };
const L = (P: LightPreset, sky: LookDef["sky"], sat: number, near: number, far: number, bounce: C3, discs: Discs, shadowMin = 8, cardGain = 1.03): LookDef =>
  ({ light: P, sky, fog: [P.fog, near, far], sat, bounce, sunAz: P.az, sunEl: P.el, ...discs, near: 0.03, shadowMin, cardGain });
export const LOOKS: Record<Look, LookDef> = {
  dusk: L(dusk, duskSky, 1.1, 30, 200, [0.14, 0.1, 0.06], D_NONE, 6),
  night: L(night, nightSky, 1.04, 30, 200, [0.06, 0.08, 0.14], D_NONE, 6),
  morning: L(morning, mornSky, 1.06, 30, 200, [0.12, 0.11, 0.08], D_NONE, 6),
  bath: L(bath, closedSky, 1.08, 30, 200, [0.12, 0.1, 0.08], D_NONE, 6),
  wash: L(wash, closedSky, 1.08, 30, 200, [0.06, 0.1, 0.16], D_NONE, 6),
  cells: L(cells, closedSky, 1.1, 30, 200, [0.08, 0.1, 0.16], D_NONE, 6),
};
