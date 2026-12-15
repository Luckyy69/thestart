// "Baby Memory" per-look light rigs (OWNER: agent a, sets + looks). RULE 3: a LOW SUN, long shadows, blue shade, haze; the light CHANGES
// when the story turns, with a VISIBLE cause. Sun azimuths are CAMERA-RELATIVE (bridge/lights.ts): 0 = ahead (backlight), +90 = screen
// right, 180 = behind the camera; world.ts freezes the sun per shot from the shot's mean view direction (SUN_FROM: 5 uses shot 1's view).
// Every sun is PINNED TO A WORLD BEARING and its camera-relative az is SOLVED from the owner shot's mean view.
// Skies: 5 stops c[i] at elevation e[i] deg, ON-SCREEN colours. lit / shade / lift are linear multipliers for the world two-tone
// (bridge/shade.ts TONE); charTint / sideTint / charShade tint the character cards (CHAR).
//
// The colour arc (LEAD FIRST PASS (derived from stomach's golden / factory rigs): tune all five to RULE 3):
//   "golden"        THE GARDEN (1, 5 = THE LOOP): the LOW golden-hour sun (GARDEN_SUN_BEARING 282, el 6: from the back-right = warm rims on
//                   BEAN's screen-right edge): LONG shadows across the lawn, BLUE SHADE, warm haze + motes; THE SUN DISC visible (world
//                   sunDisc ON; framed in C5photo by the cam pass); his face warm + clean; the mustard cardigan + the white polaroid distinct.
//   "lane"          MEMORY LANE (2): golden hour with the sun LOW AHEAD (LANE_SUN_BEARING 288, el 7: backlight down the path: rim-lit
//                   lavender, long shadows toward the camera, THE SUN DISC framable in C2age3); the fog bank (lightfx) cool white-lilac in
//                   the blue shade, AGE 3 in warm sun beyond it.
//   "nursery"       THE NURSERY (3): warm late-afternoon sun through the window (NURSERY_SUN_BEARING 282, el 24): feathered warm patches on
//                   the floor + the mat (lightfx), cool blue room shade, soft cream bounce; baby BEAN's face warm + clean.
//   "dim"           THE MEMORY LIBRARY before the turn (360-371): sleepy: a soft dusky blue-violet rig, the moon NIGHT-LIGHT the visible
//                   warm source (lightfx glow); the shelves + colours still readable (never murky, never black).
//   "construction"  THE TURN (371-375 on): the WORK-LAMPS snap on: a bright warm-white key from the lamps (LIB_KEY_BEARING 100, el 40), warm
//                   amber-gold fill, lilac shade; everything crisp + busy; faces + "MEMORY CENTER" + "UNDER CONSTRUCTION" readable.
import { LIGHTS, LightPreset } from "../bridge/lights";
import { Look, SHOTS, V3, camAt, GARDEN_SUN_BEARING, GARDEN_SUN_EL, LANE_SUN_BEARING, LANE_SUN_EL, NURSERY_SUN_BEARING, NURSERY_SUN_EL, LIB_KEY_BEARING, LIB_KEY_EL } from "./story";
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
const laneSky = { c: ["#ffb070", "#ff985e", "#f08a78", "#d488a8", "#7a8ad8"], e: [0, 3.5, 10, 24, 55] };
const roomSky = { c: ["#e8c8b0", "#e8c8b0", "#d8b8c0", "#c8a8c8", "#b098c8"], e: [0, 3.5, 10, 24, 55] };   // never seen (closed rooms)

// ---- the suns: pinned to WORLD bearings ----
export type SunKey = "garden" | "lane" | "nursery" | "library";
/** WORLD sun bearings per sun group (deg, atan2(z, x) of the horizontal vector TOWARD the sun) + elevations (deg). 270 = -z, 90 = +z, 180 = -x. */
export const SUN_BEARING: Record<SunKey, number> = { garden: GARDEN_SUN_BEARING, lane: LANE_SUN_BEARING, nursery: NURSERY_SUN_BEARING, library: LIB_KEY_BEARING };
export const SUN_EL: Record<SunKey, number> = { garden: GARDEN_SUN_EL, lane: LANE_SUN_EL, nursery: NURSERY_SUN_EL, library: LIB_KEY_EL };
/** unit WORLD direction the light TRAVELS in (from the sun into the scene) for a sun group */
export const sunTravel = (key: SunKey): V3 => {
  const b = (SUN_BEARING[key] * Math.PI) / 180, e = (SUN_EL[key] * Math.PI) / 180;
  return [-Math.cos(b) * Math.cos(e), -Math.sin(e), -Math.sin(b) * Math.cos(e)];
};
const KEY_OF: Record<Look, SunKey> = { golden: "garden", lane: "lane", nursery: "nursery", dim: "library", construction: "library" };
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
// THE LOOP: shot 5 freezes its sun from SHOT 1's mean view (story SUN_FROM 5 -> 1): one az = one WORLD bearing. dim -> construction only
// changes colour + strength (one sun group).
const SUN_GD = sunOf(1, "garden"), SUN_LN = sunOf(2, "lane"), SUN_NU = sunOf(3, "nursery"), SUN_LB = sunOf(4, "library");
// THE GARDEN at golden hour: a warm low side / back light + rims, warm bounce on faces, BLUE shade, warm haze
const golden = mk(goldP, { ...SUN_GD, lit: [2.1, 1.6, 1.05], shade: [0.42, 0.46, 0.74], lift: [0.05, 0.05, 0.1], term: 0.06, lambert: 0.35, sideK: 0.86,
  charTint: [1.0, 0.97, 0.95], sideTint: [0.86, 0.92, 1.08], charShade: 0.9, charGrad: 0.05, sunCol: "#ffb070", sunI: 3.6, sky: "#9aa8e0", ground: "#5a6a3a", hemiI: 0.8,
  fog: "#f0c0a0", actorShadow: true, bias: -0.0005, normalBias: 0.025 });
// MEMORY LANE: the low sun ahead (backlight), a touch more haze
const lane = mk(golden, { ...SUN_LN, lit: [2.15, 1.6, 1.0], shade: [0.44, 0.48, 0.78], sunCol: "#ffa868", fog: "#f2c8b0" });
// THE NURSERY: warm window sun, cool shade, cream bounce
const nursery = mk(golden, { ...SUN_NU, lit: [1.85, 1.55, 1.2], shade: [0.66, 0.64, 0.8], lift: [0.1, 0.08, 0.07], sunCol: "#ffc890", sunI: 3.0, sky: "#c8d0f0", ground: "#a8805a",
  hemiI: 1.0, fog: "#f0d8c0" });
// THE LIBRARY asleep: dusky blue-violet, low key (the night-light glow is lightfx's)
const dim = mk(golden, { ...SUN_LB, lit: [0.66, 0.72, 1.12], shade: [0.3, 0.32, 0.6], lift: [0.06, 0.06, 0.12], sunCol: "#9aa4ff", sunI: 1.0, sky: "#7a78c8", ground: "#4a3a6a",
  hemiI: 0.75, fog: "#4a4a8a", charTint: [0.95, 0.95, 1.05], sideTint: [0.9, 0.9, 1.1] });
// THE TURN: the WORK-LAMPS on: bright warm-white key, gold fill, lilac shade
const construction = mk(dim, { lit: [2.0, 1.75, 1.4], shade: [0.5, 0.42, 0.66], lift: [0.07, 0.06, 0.08], sunCol: "#fff0d0", sunI: 3.0, sky: "#ffd8b0", ground: "#8a6a5a",
  hemiI: 1.0, fog: "#c8a8c8", charTint: [1.0, 0.98, 0.96], sideTint: [0.95, 0.92, 1.04] });
const L = (P: LightPreset, sky: LookDef["sky"], sat: number, near: number, far: number, bounce: C3, sunDisc = false, shadowMin = 8, cardGain = 1.03): LookDef =>
  ({ light: P, sky, fog: [P.fog, near, far], sat, bounce, sunAz: P.az, sunEl: P.el, sunDisc, near: 0.03, shadowMin, cardGain });
// sunDisc: ON outdoors (THE SUN DISC must be in frame at least once: C5photo; also framable in C2age3), OFF in the rooms (the nursery
// window paints its own sun; the library's sources are the night-light + the work-lamps).
export const LOOKS: Record<Look, LookDef> = {
  golden: L(golden, goldenSky, 1.1, 40, 260, [0.14, 0.1, 0.06], true, 6),
  lane: L(lane, laneSky, 1.1, 30, 240, [0.14, 0.1, 0.06], true, 6),
  nursery: L(nursery, roomSky, 1.08, 30, 200, [0.13, 0.1, 0.07], false, 6),
  dim: L(dim, roomSky, 1.0, 30, 200, [0.06, 0.06, 0.1], false, 8),
  construction: L(construction, roomSky, 1.08, 30, 200, [0.13, 0.1, 0.07], false, 8),
};
