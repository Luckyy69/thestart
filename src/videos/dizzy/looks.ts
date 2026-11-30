// "The Room Keeps Spinning" per-look light rigs (OWNER: agent a, sets + looks). RULE 3: a low sun, long shadows, blue
// shade, haze; the light CHANGES when the story turns. Sun azimuths are CAMERA-RELATIVE (bridge/lights.ts): 0 = ahead
// (backlight), +90 = screen right, 180 = behind the camera; world.ts freezes the sun per shot from the shot's mean view
// direction (SUN_FROM shares a sun between shots). Every sun is PINNED TO A WORLD BEARING (SUN_BEARING / SUN_EL) and its
// camera-relative az is SOLVED from the owner shot's mean view, so the light stays locked whatever the cameras do. Skies:
// 5 stops c[i] at elevation e[i] deg, ON-SCREEN colours (world.ts pre-inverts the tone map). lit / shade / lift are
// linear multipliers for the world two-tone (bridge/shade.ts TONE); charTint / sideTint / charShade tint the character
// cards (CHAR). lightfx reads sunTravel(key).
//
// FIRST PASS (lead, from headrush: tune them all). The colour arc: "room" the golden-hour living room (a honey backlight
// through the blinds, long striped shadows toward us, blue room shade) -> "ear" inside BEAN's ear: the inner-ear cavern
// + BRAIN HQ under a warm low peach key raking in from the left (light coming down the ear canal), pearly lilac-blue shade,
// a pink-aqua haze (the glossy canals catch the key) -> "panic" ("who do I believe?!"): HQ's alarm: hot magenta-red key,
// deep violet shade (flashing panel lamps: lightfx) -> HARD CUT "peak": the pop-art MEME light in the room (hot warm-white
// key, magenta-navy shade) -> "room" -> THE TURN "stage": the ballet stage: a warm low amber KEY from upstage-left (long
// shadows toward the house), a DEEP COOL BLUE wash + cyc, theatre haze in the beams (a different, cooler, theatrical world
// at once) -> "calm": the dancer's HQ: a soft lavender evening, a warm tea-lamp glow -> "dusk": the cool evening-blue
// living room (the lamp low, the TV glow).
// SUN GROUPS (equal az/el inside each, so ramps + shared suns never move a shadow):
//   room : room = peak = dusk (shots 1, 3, 6; SUN_FROM 3:1, 6:1). The blinds bearing (behind-left).
//   ear  : ear = panic = calm (shots 2, 5; SUN_FROM 5:2). From the upstage-LEFT, low (bearing -148: BACKLIT: the sun enters through
//          the round ear-canal mouth on the back wall: sets_ear's analytic aperture; HQ gets a left-wall window beam).
//   stage: stage (shot 4). Upstage-left, low (backlight: shadows toward the house).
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

// ---- skies (on-screen colours, elevation stops in degrees). The room sky only shows through the window (sets paints
// the view); the ear has none (a deep lilac-plum void past the cavern); the stage = the house dark + the cyc (sets).
const roomSky = { c: ["#ffd49a", "#ffc28a", "#f2b6a0", "#9cb6e0", "#5e8ad0"], e: [0, 3, 9, 22, 50] };
const peakSky = { c: ["#fff27a", "#ffc84a", "#ff7a8a", "#7a4ab8", "#3a1a6a"], e: [0, 3, 9, 22, 50] };
const earSky = { c: ["#7a4a6e", "#5e3a62", "#46305a", "#2e2246", "#1a1430"], e: [0, 4, 12, 26, 55] };
const panicSky = { c: ["#8a2a4a", "#6a2048", "#4a1840", "#2e1030", "#1a0a1e"], e: [0, 4, 12, 26, 55] };
const stageSky = { c: ["#1e2a5a", "#18224c", "#121a3c", "#0c122c", "#080c1e"], e: [0, 4, 12, 26, 55] };
const calmSky = { c: ["#8a7ab8", "#6a62a8", "#4c4a8a", "#30306a", "#1a1a44"], e: [0, 4, 12, 26, 55] };
const duskSky = { c: ["#8a92d4", "#6a74c0", "#4a56a0", "#2e3878", "#161e4c"], e: [0, 3, 9, 22, 50] };

// ---- the suns: pinned to WORLD bearings ----
/** a sun group = a place (every look of a place shares its sun) */
export type SunKey = Place;
/** WORLD sun bearings per sun group (deg, atan2(z, x) of the horizontal vector TOWARD the sun) + elevations (deg) */
export const SUN_BEARING: Record<SunKey, number> = { room: -104, ear: -148, stage: -130 };
export const SUN_EL: Record<SunKey, number> = { room: 24, ear: 22, stage: 16 };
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
/** solved from the OWNER shot of each group (SUN_FROM: shots 3 + 6 use shot 1's sun, shot 5 uses shot 2's) */
const sunOf = (id: number, key: SunKey) => ({ az: azFor(id, SUN_BEARING[key]), el: SUN_EL[key] });

// ---- light presets ----
const SUN_ROOM = sunOf(1, "room"), SUN_EAR = sunOf(2, "ear"), SUN_STAGE = sunOf(4, "stage");
// the golden living room: honey key through the blinds, BLUE shade
const room = mk(gold, { ...SUN_ROOM, lit: [1.95, 1.52, 1.02], shade: [0.25, 0.32, 0.66], lift: [0.03, 0.042, 0.095], term: 0.07, lambert: 0.28, sideK: 0.84,
  charTint: [1.0, 0.94, 0.84], sideTint: [0.78, 0.88, 1.08], charShade: 0.84, charGrad: 0.07, sunCol: "#ffd49a", sunI: 5.2, sky: "#c8dcf6", ground: "#7a7088", hemiI: 0.46,
  fog: "#9cacd4", actorShadow: true, bias: -0.0005, normalBias: 0.025 });
// THE PEAK: a hard pop-art warm-white key, magenta-navy shade, saturation up
const peak = mk(room, { lit: [2.45, 2.15, 1.25], shade: [0.32, 0.08, 0.44], lift: [0.03, 0.01, 0.065], term: 0.05,
  charTint: [1.08, 1.02, 0.86], sideTint: [1.1, 0.58, 1.2], charShade: 0.64, sunCol: "#fff2b0", sunI: 7.0, sky: "#8a6ad8", ground: "#4a1a5a", hemiI: 0.3, fog: "#4a3a8a" });
// inside the ear: a warm low peach key from the left, pearly lilac-blue shade, pink-aqua haze
const ear = mk(gold, { ...SUN_EAR, lit: [2.0, 1.55, 1.15], shade: [0.24, 0.24, 0.52], lift: [0.035, 0.034, 0.08], term: 0.07, lambert: 0.3, sideK: 0.84,
  charTint: [1.03, 0.95, 0.88], sideTint: [0.78, 0.82, 1.1], charShade: 0.82, charGrad: 0.07, sunCol: "#ffc8a0", sunI: 5.0, sky: "#9a8ac8", ground: "#3a2a4a", hemiI: 0.44,
  fog: "#3a3058", actorShadow: true, bias: -0.0005, normalBias: 0.025 });
// "who do I believe?!": HQ's alarm: hot magenta-red key, deep violet shade (faces readable)
const panic = mk(ear, { lit: [2.45, 1.2, 1.1], shade: [0.3, 0.06, 0.3], lift: [0.05, 0.012, 0.045], charTint: [1.1, 0.9, 0.9], sideTint: [1.1, 0.5, 0.9],
  charShade: 0.74, sunCol: "#ff7aa0", sunI: 6.0, sky: "#a04a7a", ground: "#3a1030", hemiI: 0.36, fog: "#4a1a3a" });
// THE TURN: the ballet stage: a warm low amber key from upstage-left, a DEEP COOL BLUE wash, theatre haze
const stage = mk(gold, { ...SUN_STAGE, lit: [2.2, 1.6, 0.95], shade: [0.14, 0.24, 0.72], lift: [0.03, 0.05, 0.14], term: 0.07, lambert: 0.3, sideK: 0.84,
  charTint: [1.02, 0.96, 0.9], sideTint: [0.66, 0.82, 1.2], charShade: 0.8, charGrad: 0.07, sunCol: "#ffc47a", sunI: 5.6, sky: "#5a7ad8", ground: "#1a1a3a", hemiI: 0.4,
  fog: "#1a2450", actorShadow: true, bias: -0.0005, normalBias: 0.025 });
// the DANCER's HQ: a soft lavender evening, cosy (the tea lamp: lightfx)
// (qa) pushed away from shot 2's "ear": a dimmer lavender key + violet shade; the warm comes from the tea lamp (lightfx tea)
const calm = mk(ear, { lit: [1.2, 1.02, 1.42], shade: [0.2, 0.15, 0.52], lift: [0.035, 0.025, 0.09], charTint: [1.05, 0.95, 0.92], sideTint: [0.78, 0.7, 1.2],
  charShade: 0.8, sunCol: "#c8b4ff", sunI: 3.0, sky: "#7a68c8", ground: "#2a2048", hemiI: 0.42, fog: "#2a2256" });
// THE BUTTON: the living room at dusk: cool evening blue (a dim periwinkle through the blinds), the lamp + the TV's glow (lightfx)
const dusk = mk(room, { lit: [0.98, 1.1, 1.62], shade: [0.12, 0.155, 0.38], lift: [0.022, 0.03, 0.075], term: 0.06, charTint: [0.86, 0.92, 1.06], sideTint: [0.62, 0.72, 1.12],
  charShade: 0.76, sunCol: "#a8b8ff", sunI: 2.6, sky: "#5a6ab8", ground: "#2a2a44", hemiI: 0.42, fog: "#3a4478" });

const L = (P: LightPreset, sky: LookDef["sky"], sat: number, near: number, far: number, bounce: C3, sunDisc = false, shadowMin = 8, cardGain = 1.03): LookDef =>
  ({ light: P, sky, fog: [P.fog, near, far], sat, bounce, sunAz: P.az, sunEl: P.el, sunDisc, near: 0.03, shadowMin, cardGain });
// fog = a BLUE / lavender / indigo distance haze (never beige) that only starts past each set's depth, so faces + text
// stay clean; the visible haze is lightfx's soft cones + mist, guarded off faces + text.
export const LOOKS: Record<Look, LookDef> = {
  room: L(room, roomSky, 1.06, 9, 60, [0.035, 0.026, 0.014]),
  ear: L(ear, earSky, 1.06, 12, 70, [0.034, 0.026, 0.03]),
  panic: L(panic, panicSky, 1.12, 10, 60, [0.04, 0.012, 0.025]),
  peak: L(peak, peakSky, 1.18, 4.5, 40, [0.03, 0.02, 0.045]),
  stage: L(stage, stageSky, 1.08, 14, 80, [0.03, 0.02, 0.04]),
  calm: L(calm, calmSky, 1.0, 12, 70, [0.026, 0.022, 0.034]),
  dusk: L(dusk, duskSky, 1.02, 8, 55, [0.012, 0.016, 0.032]),
};
