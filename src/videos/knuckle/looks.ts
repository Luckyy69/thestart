// "Bubble Pop" per-look light rigs (OWNER: looks agent; this is the lead's FIRST PASS: tune every look on stills).
// RULE 3: a low sun, long shadows, blue shade, haze; the light CHANGES when the story turns. Sun azimuths are
// CAMERA-RELATIVE (bridge/lights.ts): 0 = ahead (backlight), +90 = screen right, 180 = behind the camera; world.ts
// freezes the sun per shot from the shot's mean view direction (SUN_FROM shares a sun between shots). Skies: 5 stops c[i]
// at elevation e[i] deg, ON-SCREEN colours (world.ts pre-inverts the tone map). lit / shade / lift are linear multipliers
// for the world two-tone (bridge/shade.ts TONE); charTint / sideTint / charShade tint the character cards (CHAR).
// Places with their own shader rig may read sunAz / sunEl.
//
// The colour arc: a WARM low MORNING sun through the library's tall right windows (honey stripes across the table, blue
// shade between the shelves) -> the SYNOVIAL SPA: warm golden-honey pool under a glowing pink capsule (a cosy spa) ->
// "pull": tense (cooler key, the shade deepens, the pool's gold dulls) -> "bubble": a pearly cyan-white glow from the
// gap (the birth) -> THE PEAK: the library under a hard bubble-CYAN key, magenta shade (pop-art) -> "refill": calm,
// dim, sleepy lavender (bedtime for the bubble) -> THE TURN "now the weird part": the doctor's STUDY, venetian-blind
// stripes of a low late sun, dusty TEAL shade, amber haze (noir mystery) -> "xray": the lightbox flickers on, the room
// drops dim, a cold blue-white glow -> the STAGE: a warm spotlight key on the doctor, deep blue house (the prize).
//   lib    : low warm MORNING sun through the three tall arched windows in the RIGHT wall (x +3.6): WORLD bearing
//            LIB_SUN_BEARING (toward the sun: +x, a touch +z), el 12 -> the light travels -x and slightly AWAY from the
//            lens, so the middle window's honey stripe lies across the reading table + BEAN, the back window's across the
//            readers + the librarian's desk, the front window's on the floor in front; long shadows run screen-left
//            along the floor; the gaps between the stripes are BLUE shade.
//   joint  : the "sun" = the glow through the capsule dome from the RIGHT, a touch behind (SUN_BEARING.joint, el 28: low
//            enough for long bone shadows across the pool + deck); ground/bounce = the gold pool. Rose shade.
//   pull   : (ramp joint -> pull 205-228) SAME az/el: cooler key, deeper violet shade, less lift (tense).
//   bubble : (ramp pull -> bubble 318-340; shot 4 starts here) SAME az/el: pearl-cyan key, the gap glows (lightfx).
//   peak   : the library (SUN_FROM 3:1, the SAME az/el as lib): a hard bubble-CYAN key, magenta-navy shade, pop-art.
//            World saturation DOWN (0.74): the honey wood would go olive under cyan; desaturated it reads cyan-lilac and
//            BEAN's card (CHAR, not uSat) pops against it.
//   refill : (ramp bubble -> refill 440-475) SAME az/el as joint: dim lavender, low hemi, cosy bedtime.
//   study  : THE TURN. Low LATE sun through the RIGHT-wall venetian blinds (STUDY_SUN_BEARING, el 10): the light travels
//            -x and away from the lens, raking hard stripes across the desk, the doctor and the back wall below the
//            clock + lightbox; dusty TEAL shade, amber haze. Different at once from the honey library + pink spa.
//   xray   : (ramp study -> xray 886-900) SAME az/el: the room dims (key, shade, lift, hemi down), a cold key; the
//            lightbox glow (lightfx) carries the frame.
//   stage  : a warm follow-SPOT from the back of the house, front-left (STAGE_SUN_BEARING, el 26): faces lit, the
//            doctor's long shadow on the red curtain behind; deep blue house shade.
import { LIGHTS, LightPreset } from "../bridge/lights";
import { Look, Place, SHOTS, V3, camAt } from "./story";
type C3 = [number, number, number];
export type LookDef = {
  light: LightPreset; sky: { c: string[]; e: number[] }; fog: [string, number, number]; sat: number; bounce: C3;
  sunAz: number; sunEl: number; sunDisc: boolean; near: number; shadowMin: number;
};
const gold = LIGHTS.golden;
const mk = (base: LightPreset, o: Partial<LightPreset>): LightPreset => ({ ...base, ...o });

// ---- skies (on-screen colours, elevation stops in degrees) ----
const libSky = { c: ["#fff0d0", "#ffe2b4", "#d8e4f0", "#a8c8ec", "#78a6e0"], e: [0, 3, 9, 22, 50] };
const jointSky = { c: ["#ffd08c", "#f8b88c", "#f09a9a", "#d07a96", "#8a4a78"], e: [0, 3, 9, 20, 46] };
const pullSky = { c: ["#e8a888", "#c88a8c", "#a06a84", "#704a70", "#40304e"], e: [0, 3, 9, 20, 46] };
const bubbleSky = { c: ["#d8f4ff", "#b8e4f4", "#a0c8e8", "#8a9ad0", "#5a5a9a"], e: [0, 3, 9, 20, 46] };
const peakSky = { c: ["#7ae8ff", "#4ab8e8", "#3a78c8", "#5a3a9a", "#3a1a6a"], e: [0, 3, 9, 22, 50] };
const refillSky = { c: ["#c8b0d8", "#a898c8", "#8a7ab0", "#5a5088", "#2e2a5a"], e: [0, 3, 9, 20, 46] };
const studySky = { c: ["#ffd8a0", "#e8c090", "#a8b4a8", "#6a8a90", "#3a5a6a"], e: [0, 3, 9, 22, 50] };
const xraySky = { c: ["#8ab0c8", "#6a90b0", "#4a6a8a", "#2e4460", "#18243a"], e: [0, 3, 9, 22, 50] };
const stageSky = { c: ["#3a3a6a", "#2a2a5a", "#20204a", "#16163a", "#0e0e2a"], e: [0, 3, 9, 22, 50] };

// ---- the suns: pinned to WORLD bearings ----
/** WORLD sun bearings per place (deg, atan2(z, x) of the horizontal vector TOWARD the sun) + elevations (deg). The
 *  world.ts sun is camera-relative (frozen per shot from the shot's mean view), so each look's az is SOLVED from its
 *  bearing and the mean view of the shot that owns the sun (same sampling as world.ts shotSun; SUN_FROM: peak uses
 *  shot 1, the refill shot 4 uses shot 2): the light stays locked to the windows whatever the cameras do. Every look
 *  of a place shares one bearing + el, so ramps and shared suns never move the shadows.
 *  SETS: align windows/blinds with sunTravel(place): LIB: the middle window's stripe crosses the table + BEAN, the
 *  back window's the readers + the librarian; STUDY: the blind stripes cross the desk, the doctor + the back wall
 *  (below the clock + lightbox). */
export const SUN_BEARING: Record<Place, number> = { lib: 7, joint: -25, study: 20, stage: 112 };
export const SUN_EL: Record<Place, number> = { lib: 12, joint: 28, study: 10, stage: 26 };
/** unit WORLD direction the sunlight TRAVELS in (from the sun into the room) for a place */
export const sunTravel = (place: Place): V3 => {
  const b = (SUN_BEARING[place] * Math.PI) / 180, e = (SUN_EL[place] * Math.PI) / 180;
  return [-Math.cos(b) * Math.cos(e), -Math.sin(e), -Math.sin(b) * Math.cos(e)];
};
/** the camera-relative az that puts shot id's frozen sun on a world bearing */
const azFor = (id: number, bearing: number) => {
  const s = SHOTS[id - 1];
  let fx = 0, fz = 0;
  for (let f = s.a; f < s.b; f += 3) { const c = camAt(id, f), x = c.look[0] - c.pos[0], z = c.look[2] - c.pos[2], n = Math.hypot(x, z) || 1; fx += x / n; fz += z / n; }
  let az = bearing - (Math.atan2(fz, fx) * 180) / Math.PI;
  while (az > 180) az -= 360;
  while (az <= -180) az += 360;
  return Math.round(az * 10) / 10;
};
const sunOf = (id: number, place: Place) => ({ az: azFor(id, SUN_BEARING[place]), el: SUN_EL[place] });

// ---- light presets ----
const SUN_LIB = sunOf(1, "lib"), SUN_JOINT = sunOf(2, "joint"), SUN_STUDY = sunOf(5, "study"), SUN_STAGE = sunOf(6, "stage");
const lib = mk(gold, { ...SUN_LIB, lit: [1.95, 1.6, 1.12], shade: [0.26, 0.34, 0.68], lift: [0.03, 0.04, 0.09], term: 0.07, lambert: 0.28, sideK: 0.84,
  charTint: [1.0, 0.94, 0.84], sideTint: [0.78, 0.88, 1.06], charShade: 0.84, charGrad: 0.07, sunCol: "#ffe2b0", sunI: 5.2, sky: "#cfe0f6", ground: "#9a8068", hemiI: 0.46,
  fog: "#f0e0cc", actorShadow: true, bias: -0.0005, normalBias: 0.025 });
const peak = mk(lib, { lit: [1.1, 1.6, 2.4], shade: [0.34, 0.09, 0.46], lift: [0.035, 0.01, 0.07], term: 0.05,
  charTint: [0.9, 1.0, 1.1], sideTint: [1.1, 0.6, 1.2], charShade: 0.66, sunCol: "#b8f4ff", sunI: 7.0, sky: "#5a8ad8", ground: "#4a1a5a", hemiI: 0.3,
  fog: "#3a3a8a" });
const joint = mk(gold, { ...SUN_JOINT, lit: [2.0, 1.55, 1.05], shade: [0.52, 0.3, 0.36], lift: [0.07, 0.045, 0.05], term: 0.09, lambert: 0.35,
  charTint: [1.0, 0.92, 0.82], sideTint: [1.04, 0.94, 0.7], charShade: 0.86, sunCol: "#ffd8b0", sunI: 5.0, sky: "#ffc0b0", ground: "#d8a040", hemiI: 0.45,
  fog: "#e8a080", actorShadow: true, bias: -0.0004, normalBias: 0.02 });
const pull = mk(joint, { lit: [1.6, 1.4, 1.3], shade: [0.3, 0.2, 0.4], lift: [0.03, 0.025, 0.05], charTint: [0.94, 0.92, 0.96], sunCol: "#f0d8e0", sunI: 4.6,
  sky: "#c890a8", ground: "#8a6040", hemiI: 0.38, fog: "#a87080" });
const bubble = mk(joint, { lit: [1.6, 1.9, 2.1], shade: [0.3, 0.3, 0.55], lift: [0.05, 0.06, 0.09], charTint: [0.94, 1.0, 1.06], sideTint: [0.8, 0.94, 1.1],
  sunCol: "#e0f8ff", sunI: 5.2, sky: "#b8e0f0", ground: "#c0a060", hemiI: 0.48, fog: "#a8c8e0" });
const refill = mk(joint, { lit: [1.45, 1.3, 1.55], shade: [0.22, 0.2, 0.42], lift: [0.03, 0.03, 0.06], charTint: [0.9, 0.88, 0.98], sideTint: [0.8, 0.8, 1.1],
  charShade: 0.78, sunCol: "#d8c8f0", sunI: 4.0, sky: "#9a8ac0", ground: "#7a6050", hemiI: 0.34, fog: "#7a6a98" });
const study = mk(gold, { ...SUN_STUDY, lit: [2.1, 1.62, 1.0], shade: [0.18, 0.42, 0.52], lift: [0.035, 0.075, 0.09], term: 0.07, lambert: 0.3,
  charTint: [1.0, 0.92, 0.8], sideTint: [0.72, 0.94, 1.0], charShade: 0.84, sunCol: "#ffcc88", sunI: 5.6, sky: "#a8c4c0", ground: "#5a4a38", hemiI: 0.42,
  fog: "#c8b08a", actorShadow: true, bias: -0.0004, normalBias: 0.02 });
const xray = mk(study, { lit: [1.3, 1.6, 2.0], shade: [0.1, 0.17, 0.3], lift: [0.015, 0.03, 0.05], charTint: [0.86, 0.96, 1.12], sideTint: [0.6, 0.8, 1.2],
  charShade: 0.62, sunCol: "#cce8ff", sunI: 4.2, sky: "#4a6a8a", ground: "#1a2430", hemiI: 0.22, fog: "#2e4460" });
const stage = mk(gold, { ...SUN_STAGE, lit: [1.9, 1.5, 1.05], shade: [0.08, 0.1, 0.32], lift: [0.015, 0.02, 0.06], term: 0.06, lambert: 0.3,
  charTint: [1.04, 0.96, 0.86], sideTint: [0.66, 0.74, 1.1], charShade: 0.7, sunCol: "#fff0c8", sunI: 6.4, sky: "#2a2a5a", ground: "#3a2028", hemiI: 0.26,
  fog: "#2a2448", actorShadow: true, bias: -0.0004, normalBias: 0.02 });

const L = (P: LightPreset, sky: LookDef["sky"], sat: number, near: number, far: number, bounce: C3, sunDisc = false, shadowMin = 8): LookDef =>
  ({ light: P, sky, fog: [P.fog, near, far], sat, bounce, sunAz: P.az, sunEl: P.el, sunDisc, near: 0.05, shadowMin });
export const LOOKS: Record<Look, LookDef> = {
  lib: L(lib, libSky, 1.06, 10, 80, [0.035, 0.026, 0.014]),
  joint: L(joint, jointSky, 1.1, 8, 60, [0.07, 0.05, 0.015]),
  pull: L(pull, pullSky, 1.04, 7, 50, [0.03, 0.025, 0.02]),
  bubble: L(bubble, bubbleSky, 1.08, 8, 60, [0.03, 0.05, 0.06]),
  peak: L(peak, peakSky, 0.7, 4, 40, [0.02, 0.01, 0.05]),
  refill: L(refill, refillSky, 1.02, 7, 50, [0.025, 0.02, 0.04]),
  study: L(study, studySky, 1.04, 7, 50, [0.035, 0.03, 0.015]),
  xray: L(xray, xraySky, 1.0, 5, 35, [0.01, 0.02, 0.035]),
  stage: L(stage, stageSky, 1.02, 6, 45, [0.03, 0.015, 0.01]),
};
