// "The Door Did It" per-look light rigs (OWNER: agent a, sets + looks). RULE 3: a low sun, long shadows, blue shade,
// haze; the light CHANGES when the story turns. Sun azimuths are CAMERA-RELATIVE (bridge/lights.ts): 0 = ahead
// (backlight), +90 = screen right, 180 = behind the camera; world.ts freezes the sun per shot from the shot's mean view
// direction (SUN_FROM shares a sun between shots). Every sun is PINNED TO A WORLD BEARING (SUN_BEARING / SUN_EL) and its
// camera-relative az is SOLVED from the owner shot's mean view, so the light stays locked to the windows whatever the
// cameras do. Skies: 5 stops c[i] at elevation e[i] deg, ON-SCREEN colours (world.ts pre-inverts the tone map). lit /
// shade / lift are linear multipliers for the world two-tone (bridge/shade.ts TONE); charTint / sideTint / charShade tint
// the character cards (CHAR). lightfx reads sunTravel(key).
//
// FIRST PASS (lead, copied from asleep: tune them all). The colour arc: "hall" a warm low GOLDEN-HOUR sun through the
// hall window + the kitchen window spilling through the doorway (honey backlight, long shadows toward us, blue hallway
// shade) -> "edit" inside the brain: a warm amber PROJECTOR key in a plum-navy cutting room, a hazy beam -> "poof" ("closes
// the old tab"): the warmth drains to a cool, dim, forgetful grey-blue -> HARD CUT "kitchen": golden kitchen light
// (same sun as the hall) -> "peak": the pop-art MEME light (hot warm-white key, magenta-navy shade) -> "kitchen" -> "lab":
// a clean bright lab, mint/white walls, a low warm sun through the high windows, cool blue shade -> THE TURN "dusk": the
// sun gone, the cool evening-blue living room lit by the TV.
// SUN GROUPS (equal az/el inside each, so ramps + shared suns never move a shadow):
//   house: hall = kitchen = peak (shots 1, 3; SUN_FROM 3:1). Behind-left through the back-wall windows.
//   edit : edit = poof (shot 2). A warm key from front-left, high-ish (the projector side).
//   lab  : lab (shot 4). Behind-right through the high windows: long shadows down the lanes toward the camera.
//   room : dusk (shot 5). The asleep living room's blinds bearing.
import { LIGHTS, LightPreset } from "../bridge/lights";
import { Look, Place, SHOTS, V3, camAt } from "./story";
type C3 = [number, number, number];
export type LookDef = {
  light: LightPreset; sky: { c: string[]; e: number[] }; fog: [string, number, number]; sat: number; bounce: C3;
  sunAz: number; sunEl: number; sunDisc: boolean; near: number; shadowMin: number;
  /** character-card gain (bridge/cardshade CARD_K.uGain; the card tint is luminance-normalised, so THIS is what darkens
   *  the cast): 1.03 by default */
  cardGain: number;
};
const gold = LIGHTS.golden;
const mk = (base: LightPreset, o: Partial<LightPreset>): LightPreset => ({ ...base, ...o });

// ---- skies (on-screen colours, elevation stops in degrees). The house / room skies only show through windows (sets
// paints the views); the editing room has none (a dark plum vault past the set); the lab's shows through its high windows.
const hallSky = { c: ["#ffd49a", "#ffc28a", "#f2b6a0", "#9cb6e0", "#5e8ad0"], e: [0, 3, 9, 22, 50] };
const peakSky = { c: ["#fff27a", "#ffc84a", "#ff7a8a", "#7a4ab8", "#3a1a6a"], e: [0, 3, 9, 22, 50] };
const editSky = { c: ["#5a3a5e", "#4a2e52", "#382444", "#261a34", "#160e22"], e: [0, 4, 12, 26, 55] };
const poofSky = { c: ["#5a6478", "#4a5468", "#3a4458", "#2a3244", "#1a2030"], e: [0, 4, 12, 26, 55] };
const labSky = { c: ["#ffe4b8", "#ffd8b0", "#d8e0f0", "#a8c4ec", "#6a98dc"], e: [0, 3, 10, 24, 52] };
const duskSky = { c: ["#8a92d4", "#6a74c0", "#4a56a0", "#2e3878", "#161e4c"], e: [0, 3, 9, 22, 50] };

// ---- the suns: pinned to WORLD bearings ----
/** a sun group = a place (every look of a place shares its sun) */
export type SunKey = Place;
/** WORLD sun bearings per sun group (deg, atan2(z, x) of the horizontal vector TOWARD the sun) + elevations (deg) */
export const SUN_BEARING: Record<SunKey, number> = { house: -135, edit: 130, lab: -68, room: -104 };
export const SUN_EL: Record<SunKey, number> = { house: 26, edit: 24, lab: 30, room: 24 };
/** unit WORLD direction the light TRAVELS in (from the sun into the scene) for a sun group */
export const sunTravel = (key: SunKey): V3 => {
  const b = (SUN_BEARING[key] * Math.PI) / 180, e = (SUN_EL[key] * Math.PI) / 180;
  return [-Math.cos(b) * Math.cos(e), -Math.sin(e), -Math.sin(b) * Math.cos(e)];
};
/** the sun group of a shot (its place) */
export const sunKeyOf = (id: number): SunKey => SHOTS[id - 1].place;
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
/** solved from the OWNER shot of each group (SUN_FROM: shot 3 uses shot 1's sun) */
const sunOf = (id: number, key: SunKey) => ({ az: azFor(id, SUN_BEARING[key]), el: SUN_EL[key] });

// ---- light presets ----
const SUN_HOUSE = sunOf(1, "house"), SUN_EDIT = sunOf(2, "edit"), SUN_LAB = sunOf(4, "lab"), SUN_ROOM = sunOf(5, "room");
// the golden hallway: honey key through the windows, BLUE shade
const hall = mk(gold, { ...SUN_HOUSE, lit: [1.95, 1.52, 1.02], shade: [0.25, 0.32, 0.66], lift: [0.03, 0.042, 0.095], term: 0.07, lambert: 0.28, sideK: 0.84,
  charTint: [1.0, 0.94, 0.84], sideTint: [0.78, 0.88, 1.08], charShade: 0.84, charGrad: 0.07, sunCol: "#ffd49a", sunI: 5.2, sky: "#c8dcf6", ground: "#7a7088", hemiI: 0.46,
  fog: "#9cacd4", actorShadow: true, bias: -0.0005, normalBias: 0.025 });
// the kitchen: the same sun, a touch warmer + brighter (tiles bounce)
const kitchen = mk(hall, { lit: [2.05, 1.6, 1.08], shade: [0.27, 0.33, 0.64], lift: [0.035, 0.045, 0.095], hemiI: 0.5 });
// THE PEAK: a hard pop-art warm-white key, magenta-navy shade, saturation up
const peak = mk(hall, { lit: [2.45, 2.15, 1.25], shade: [0.32, 0.08, 0.44], lift: [0.03, 0.01, 0.065], term: 0.05,
  charTint: [1.08, 1.02, 0.86], sideTint: [1.1, 0.58, 1.2], charShade: 0.64, sunCol: "#fff2b0", sunI: 7.0, sky: "#8a6ad8", ground: "#4a1a5a", hemiI: 0.3, fog: "#4a3a8a" });
// inside the brain: the editing room under a warm amber projector key, plum-navy shade
const edit = mk(gold, { ...SUN_EDIT, lit: [2.0, 1.45, 0.95], shade: [0.2, 0.14, 0.36], lift: [0.035, 0.024, 0.06], term: 0.07, lambert: 0.3, sideK: 0.84,
  charTint: [1.04, 0.94, 0.84], sideTint: [0.8, 0.72, 1.06], charShade: 0.82, charGrad: 0.07, sunCol: "#ffc890", sunI: 5.0, sky: "#7a5a8a", ground: "#3a2440", hemiI: 0.42,
  fog: "#3a2a4a", actorShadow: true, bias: -0.0005, normalBias: 0.025 });
// "closes the old tab": cool, dim, forgetful grey-blue (still READS)
const poof = mk(edit, { lit: [1.05, 1.12, 1.38], shade: [0.12, 0.14, 0.28], lift: [0.025, 0.028, 0.05], charTint: [0.9, 0.93, 1.02], sideTint: [0.7, 0.76, 1.04],
  charShade: 0.76, sunCol: "#b8c4e0", sunI: 3.0, sky: "#5a6478", ground: "#2a3040", hemiI: 0.4, fog: "#2a3242" });
// the lab: clean + bright, a low warm sun through the high windows, cool blue shade
const lab = mk(gold, { ...SUN_LAB, lit: [2.05, 1.75, 1.3], shade: [0.26, 0.34, 0.6], lift: [0.04, 0.05, 0.09], term: 0.08, lambert: 0.3, sideK: 0.84,
  charTint: [1.0, 0.97, 0.9], sideTint: [0.8, 0.9, 1.06], charShade: 0.86, charGrad: 0.07, sunCol: "#ffe2b4", sunI: 5.0, sky: "#d8e6f6", ground: "#8a9aa8", hemiI: 0.52,
  fog: "#b4c4e0", actorShadow: true, bias: -0.0005, normalBias: 0.025 });
// THE TURN: the living room at dusk: cool evening blue (a dim periwinkle through the blinds), the TV's glow (lightfx)
const dusk = mk(gold, { ...SUN_ROOM, lit: [0.98, 1.1, 1.62], shade: [0.12, 0.155, 0.38], lift: [0.022, 0.03, 0.075], term: 0.06, lambert: 0.28, sideK: 0.84,
  charTint: [0.86, 0.92, 1.06], sideTint: [0.62, 0.72, 1.12], charShade: 0.76, charGrad: 0.07, sunCol: "#a8b8ff", sunI: 2.6, sky: "#5a6ab8", ground: "#2a2a44", hemiI: 0.42,
  fog: "#3a4478", actorShadow: true, bias: -0.0005, normalBias: 0.025 });

const L = (P: LightPreset, sky: LookDef["sky"], sat: number, near: number, far: number, bounce: C3, sunDisc = false, shadowMin = 8, cardGain = 1.03): LookDef =>
  ({ light: P, sky, fog: [P.fog, near, far], sat, bounce, sunAz: P.az, sunEl: P.el, sunDisc, near: 0.03, shadowMin, cardGain });
// fog = a BLUE / lavender / indigo distance haze (never beige) that only starts past each set's depth, so faces + text
// stay clean; the visible haze is lightfx's soft cones + mist, guarded off faces + text
export const LOOKS: Record<Look, LookDef> = {
  hall: L(hall, hallSky, 1.06, 9, 60, [0.035, 0.026, 0.014]),
  kitchen: L(kitchen, hallSky, 1.06, 9, 60, [0.04, 0.03, 0.016]),
  peak: L(peak, peakSky, 1.18, 4.5, 40, [0.03, 0.02, 0.045]),
  edit: L(edit, editSky, 1.06, 10, 70, [0.035, 0.022, 0.02]),
  poof: L(poof, poofSky, 0.94, 8, 55, [0.012, 0.014, 0.022]),
  lab: L(lab, labSky, 1.06, 12, 80, [0.035, 0.032, 0.026]),
  dusk: L(dusk, duskSky, 1.02, 8, 55, [0.012, 0.016, 0.032]),
};
