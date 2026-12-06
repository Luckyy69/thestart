// "Breathe It Out" per-look light rigs (OWNER: agent a, sets + looks). RULE 3: a low sun, long shadows, blue shade, haze; the light
// CHANGES when the story turns. Sun azimuths are CAMERA-RELATIVE (bridge/lights.ts): 0 = ahead (backlight), +90 = screen right,
// 180 = behind the camera; world.ts freezes the sun per shot from the shot's mean view direction (SUN_FROM shares a sun between
// shots). Every sun is PINNED TO A WORLD BEARING (SUN_BEARING / SUN_EL) and its camera-relative az is SOLVED from the owner shot's
// mean view, so the light stays locked whatever the cameras do. Skies: 5 stops c[i] at elevation e[i] deg, ON-SCREEN colours
// (world.ts pre-inverts the tone map). lit / shade / lift are linear multipliers for the world two-tone (bridge/shade.ts TONE);
// charTint / sideTint / charShade tint the character cards (CHAR). lightfx reads sunTravel(key).
//
// FIRST PASS (lead; re-pointed from nostril). The colour arc: "night" (the bedroom: cool MOONLIGHT through the window over the bed + a
// warm bedside lamp; faces readable, never black) -> HARD CUT "dawn" (THE MATCH CUT on the scale: the curtains CLOSED: a blue gloom, a
// single warm sliver of sunrise through the curtain gap, the amber scale display + BEAN's flashlight the warm accents) -> HARD CUT
// "night" (the sleep + the time-lapse) -> HARD CUT "dawn" -> **THE TURN (468-486, still camera) "morning": the curtains fly open and the
// LOW MORNING SUN FLOODS IN through the window behind BEAN: long golden window shafts across the bed + floor toward the camera, a warm
// haze, BLUE shade** -> TUMMY IRIS "lab" (THE FAT LAB: a warm pink lab, the morning sun pouring DOWN THE WINDPIPE: golden shafts across
// the floor, blue-violet shade) -> HARD CUT "meme" (THE PEAK: the sunny bedroom, hotter, punchier) -> HARD CUT "gym" (the low sun through
// the gym's tall LEFT windows: long shadows to screen-right, blue shade, a dusty haze).
// SUN GROUPS (equal az/el inside each, so ramps + shared suns never move a shadow):
//   moon : night (shots 1, 2, 4, 5, 6; SUN_FROM 2:1, 4:1, 5:1, 6:1). The moon through the window over the bed, from behind-left, 30 deg.
//   dawn : dawn (shot 3, shot 7's start). Very low behind the curtains (a sliver), dim.
//   sun  : morning + meme (shot 7 after the ramp, shot 10; SUN_FROM 10:7). LOW (12 deg) through the window BEHIND the bed: backlight,
//          long shadows toward the camera. (dawn -> morning ramps the az/el between the dawn and sun groups: the sun "rises" in.)
//   lab  : lab (shots 8, 9; SUN_FROM 9:8). Down the windpipe at the back right (high-ish, 40 deg) + the warm lab lamps.
//   gym  : gym (shot 11). Low (11 deg) from screen-LEFT, a little behind BEAN.
// NO hard shadow edge may cross a face (world.ts: character cards receive no sun shadows).
import { LIGHTS, LightPreset } from "../bridge/lights";
import { Look, SHOTS, V3, camAt } from "./story";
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

// ---- skies (on-screen colours, elevation stops in degrees; seen through the bedroom window, the gym windows, the windpipe top) ----
const nightSky = { c: ["#2a4a7a", "#1e3466", "#162650", "#0e1a3a", "#080e24"], e: [0, 3, 9, 22, 50] };
const dawnSky = { c: ["#ffb88a", "#e8a0a0", "#8a90c8", "#4a5a98", "#1e2a5a"], e: [0, 3, 9, 22, 50] };
const morningSky = { c: ["#ffe0a0", "#ffd49a", "#f8c8a8", "#a8c8f0", "#6a98e0"], e: [0, 3, 9, 22, 50] };
const labSky = { c: ["#ffe0a8", "#ffd0a0", "#f8c0b0", "#a8c8f0", "#6a98e0"], e: [0, 3, 9, 22, 50] };
// (QA-B fix B13) a HOT golden morning sky in the window (no lilac)
const memeSky = { c: ["#fff2a0", "#ffd25a", "#ffaa48", "#ff8a5a", "#f07a7a"], e: [0, 3, 9, 22, 50] };
const gymSky = { c: ["#ffd49a", "#ffc48a", "#f4b8a0", "#9ec0e8", "#5a8ad8"], e: [0, 3, 9, 22, 50] };

// ---- the suns: pinned to WORLD bearings ----
export type SunKey = "moon" | "dawn" | "sun" | "lab" | "gym";
/** WORLD sun bearings per sun group (deg, atan2(z, x) of the horizontal vector TOWARD the sun) + elevations (deg). 270 = straight
 *  ahead of a camera looking -z (behind the back wall), 180 = screen-left. */
export const SUN_BEARING: Record<SunKey, number> = { moon: 252, dawn: 262, sun: 262, lab: 285, gym: 172 };   // (QA-B fix B11) gym: from the left + a touch in front: window patches + his long shadow land on the back wall + floor in frame
export const SUN_EL: Record<SunKey, number> = { moon: 30, dawn: 40, sun: 40, lab: 40, gym: 11 };
/** unit WORLD direction the light TRAVELS in (from the sun into the scene) for a sun group */
export const sunTravel = (key: SunKey): V3 => {
  const b = (SUN_BEARING[key] * Math.PI) / 180, e = (SUN_EL[key] * Math.PI) / 180;
  return [-Math.cos(b) * Math.cos(e), -Math.sin(e), -Math.sin(b) * Math.cos(e)];
};
const KEY_OF: Record<Look, SunKey> = { night: "moon", dawn: "dawn", morning: "sun", meme: "sun", lab: "lab", gym: "gym" };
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
/** solved from the OWNER shot of each group (SUN_FROM) */
const sunOf = (id: number, key: SunKey) => ({ az: azFor(id, SUN_BEARING[key]), el: SUN_EL[key] });

// ---- light presets ----
const SUN_MOON = sunOf(1, "moon"), SUN_DAWN = sunOf(3, "dawn"), SUN_SUN = sunOf(7, "sun"), SUN_LAB = sunOf(8, "lab"), SUN_GYM = sunOf(11, "gym");
// the bedroom at night: cool moonlight + (lightfx) a warm lamp; faces readable
const night = mk(gold, { ...SUN_MOON, lit: [0.85, 1.0, 1.5], shade: [0.3, 0.34, 0.62], lift: [0.05, 0.055, 0.1], term: 0.08, lambert: 0.3, sideK: 0.86,
  charTint: [0.94, 0.97, 1.06], sideTint: [0.78, 0.88, 1.18], charShade: 0.84, charGrad: 0.06, sunCol: "#a8c8ff", sunI: 2.4, sky: "#3a5a9a", ground: "#1a1a30", hemiI: 0.75,
  fog: "#142040", actorShadow: true, bias: -0.0005, normalBias: 0.025 });
// dawn behind closed curtains: a blue gloom + one warm sliver; the display + the flashlight are the warm accents
// (QA fix B9) a darker, BLUER gloom than the night (the curtains shut out the moon): the warm sliver + the display + the flashlight pop
const dawn = mk(night, { ...SUN_DAWN, lit: [1.2, 0.95, 0.9], shade: [0.22, 0.25, 0.52], lift: [0.035, 0.04, 0.085], sunCol: "#ffb070", sunI: 1.2, sky: "#4a5aa0", ground: "#1e1c38", hemiI: 0.62,
  charTint: [0.9, 0.94, 1.08], sideTint: [0.8, 0.86, 1.16], charShade: 0.8, fog: "#222a54" });
// THE TURN -> the morning: the low sun floods in through the window behind the bed: gold + blue shade
const morning = mk(gold, { ...SUN_SUN, lit: [2.0, 1.55, 1.05], shade: [0.5, 0.54, 0.82], lift: [0.06, 0.06, 0.09], term: 0.07, lambert: 0.28, sideK: 0.84,
  charTint: [1.0, 0.96, 0.9], sideTint: [0.82, 0.9, 1.08], charShade: 0.86, charGrad: 0.07, sunCol: "#ffcf8a", sunI: 4.4, sky: "#c8d8f0", ground: "#6a5a4a", hemiI: 0.8,
  fog: "#e8c8a8", actorShadow: true, bias: -0.0005, normalBias: 0.025 });
// THE PEAK: the sunny bedroom, hotter + punchier, a violet shade
// (QA-B fix B13) warmer + more saturated: a golden key, warm bounce, a cooler (blue, not lilac) shade; the face stays front-lit
const meme = mk(morning, { lit: [2.35, 1.68, 0.92], shade: [0.5, 0.46, 0.78], lift: [0.05, 0.04, 0.06], term: 0.05,
  // (meme QA) the CHARACTER cards stay near-neutral (the warm grade + set carry the heat): no orange far side across the big face
  charTint: [1.0, 0.97, 0.93], sideTint: [0.95, 0.92, 0.97], charShade: 0.9, charGrad: 0.03, sunCol: "#ffbe5a", sunI: 5.6, sky: "#ffd8a0", ground: "#6a3a22", hemiI: 0.62, fog: "#f0b080" });
// THE FAT LAB: warm pink, the morning sun down the windpipe, blue-violet shade
const lab = mk(gold, { ...SUN_LAB, lit: [1.9, 1.45, 1.08], shade: [0.66, 0.56, 0.74], lift: [0.06, 0.05, 0.075], term: 0.08, lambert: 0.3, sideK: 0.86,
  charTint: [1.0, 0.96, 0.92], sideTint: [0.84, 0.88, 1.06], charShade: 0.86, charGrad: 0.06, sunCol: "#ffcf8a", sunI: 3.6, sky: "#f0c8d0", ground: "#6a4a4a", hemiI: 0.85,
  fog: "#c89898", actorShadow: true, bias: -0.0005, normalBias: 0.025 });
// THE GYM: the low sun through the tall left windows
// (QA-B fix B11) a harder low sun (golden window patches + long shadows across the floor) against a BLUER, darker shade
const gym = mk(gold, { ...SUN_GYM, lit: [2.25, 1.62, 1.0], shade: [0.42, 0.5, 0.86], lift: [0.045, 0.05, 0.09], term: 0.07, lambert: 0.28, sideK: 0.84,
  charTint: [1.0, 0.95, 0.88], sideTint: [0.8, 0.9, 1.08], charShade: 0.86, charGrad: 0.07, sunCol: "#ffc878", sunI: 5.6, sky: "#a8c0f0", ground: "#5a4a3a", hemiI: 0.55,
  fog: "#e8c8a8", actorShadow: true, bias: -0.0005, normalBias: 0.025 });
const L = (P: LightPreset, sky: LookDef["sky"], sat: number, near: number, far: number, bounce: C3, sunDisc = false, shadowMin = 8, cardGain = 1.03): LookDef =>
  ({ light: P, sky, fog: [P.fog, near, far], sat, bounce, sunAz: P.az, sunEl: P.el, sunDisc, near: 0.03, shadowMin, cardGain });
// fog = a distance haze that only starts past each set's depth, so faces + text stay clean (the visible haze is lightfx).
export const LOOKS: Record<Look, LookDef> = {
  night: L(night, nightSky, 1.04, 12, 60, [0.02, 0.022, 0.05]),
  dawn: L(dawn, dawnSky, 1.02, 12, 60, [0.03, 0.025, 0.04]),
  morning: L(morning, morningSky, 1.08, 14, 70, [0.16, 0.11, 0.06]),
  lab: L(lab, labSky, 1.05, 12, 60, [0.12, 0.08, 0.06]),
  meme: L(meme, memeSky, 1.3, 14, 70, [0.2, 0.11, 0.05]),
  gym: L(gym, gymSky, 1.06, 16, 80, [0.14, 0.1, 0.06]),
};
