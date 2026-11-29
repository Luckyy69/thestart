// "Secret Tunnel" per-look light rigs (OWNER: looks agent). RULE 3: a low sun, long shadows, blue shade, haze; the
// light CHANGES when the story turns. Sun azimuths are CAMERA-RELATIVE (bridge/lights.ts): 0 = ahead (backlight), +90 =
// screen right, 180 = behind the camera; world.ts freezes the sun per shot from the shot's mean view direction (SUN_FROM
// shares a sun between shots). Here every sun is PINNED TO A WORLD BEARING (SUN_BEARING / SUN_EL, as knuckle) and its
// camera-relative az is SOLVED from the owner shot's mean view, so the light stays locked to the windows / the oculus
// whatever the cameras do. Skies: 5 stops c[i] at elevation e[i] deg, ON-SCREEN colours (world.ts pre-inverts the tone
// map). lit / shade / lift are linear multipliers for the world two-tone (bridge/shade.ts TONE); charTint / sideTint /
// charShade tint the character cards (CHAR). Places with their own shader rig may read sunAz / sunEl or sunTravel().
//
// The colour arc: a WARM low GOLDEN-HOUR sun through the cabin's LEFT oval windows (honey shafts across the aisle toward
// the lens, blue cabin shade) -> INSIDE THE EAR: a cosy warm room under the glowing drum skylight (the light pours DOWN
// through the membrane from the canal; blue-violet shade) -> "climb": the canal light thins + cools (pale high-altitude
// blue, the room a little dimmer) -> "bulge": pressure (a tense pink-magenta key, the stretched drum glows hot, navy-plum
// shade) -> "rush": the tunnel snaps open, a fresh bright cyan gust -> THE PEAK: the cabin under a hard pop-art cyan key,
// magenta-navy shade -> "balanced": calm, even, a soft warm-neutral (the exhale) -> THE TURN "now the weird part":
// BOLOGNA 1704 at DUSK: a low CRIMSON sun through the round oculus behind the scene + warm candle pools, deep indigo
// shade, smoky haze (baroque chiaroscuro: a DIFFERENT, mysterious light at once) -> "reveal": one candle on the patient +
// doctor, the rest falls dark -> "dusk": back in the cabin, the sun almost down: deep orange-pink shafts, longer + lower,
// a cool blue cabin (the deadpan button).
// SUN GROUPS (equal az/el inside each, so ramps + shared suns never move a shadow):
//   plane   : cabin (shot 1) = peak (shot 3, SUN_FROM 3:1). Low sun from the LEFT (-x) and AFT (-z): bearing -150, el 9.
//             The light TRAVELS +x and toward the nose / the lens: honey shafts cross the aisle diagonally, shadows run
//             long toward the camera.
//   ear     : ear = climb = bulge = rush (shot 2) = balanced (shot 4, SUN_FROM 4:2). The "sun" is the canal opening up-left
//             (OPENING_AT) shining down through the drum skylight: bearing -165, el 42 (lightfx draws the pour itself).
//   bologna : bologna = reveal (shot 5). The dusk sun straight through the OCULUS behind the scene (back wall, -z), a touch
//             from -x: bearing -96, el 18. The shaft clears the doctor's wig and runs on as a long crimson streak toward
//             the lens; everyone gets a crimson rim, their shadows run long toward us.
//   dusk    : dusk (shot 6, its own sun). The same side as the cabin, lower + more aft: bearing -142, el 4.
import { LIGHTS, LightPreset } from "../bridge/lights";
import { Look, Place, SHOTS, V3, camAt } from "./story";
type C3 = [number, number, number];
export type LookDef = {
  light: LightPreset; sky: { c: string[]; e: number[] }; fog: [string, number, number]; sat: number; bounce: C3;
  sunAz: number; sunEl: number; sunDisc: boolean; near: number; shadowMin: number;
};
const gold = LIGHTS.golden;
const mk = (base: LightPreset, o: Partial<LightPreset>): LightPreset => ({ ...base, ...o });

// ---- skies (on-screen colours, elevation stops in degrees). Interiors: the "sky" only shows past the sets' edges,
// so the ear + Bologna skies are a dark warm vignette that frames the set ----
const cabinSky = { c: ["#ffd9a0", "#ffc890", "#f0bca0", "#9cb6e0", "#5e8ad0"], e: [0, 3, 9, 22, 50] };
const earSky = { c: ["#7a3a3a", "#5e2c36", "#4a2232", "#34182a", "#200e1c"], e: [0, 3, 9, 20, 46] };
const climbSky = { c: ["#4a4a66", "#3a3a58", "#2e2c4a", "#221e3a", "#16122a"], e: [0, 3, 9, 20, 46] };
const bulgeSky = { c: ["#6a2a4e", "#561f44", "#44183a", "#30102e", "#1e0a20"], e: [0, 3, 9, 20, 46] };
const rushSky = { c: ["#24506a", "#1e425e", "#183450", "#122640", "#0c182e"], e: [0, 3, 9, 20, 46] };
const peakSky = { c: ["#7ae8ff", "#4ab8e8", "#3a78c8", "#5a3a9a", "#3a1a6a"], e: [0, 3, 9, 22, 50] };
const balancedSky = { c: ["#5e4440", "#4c3838", "#3c2c34", "#2a2030", "#1a1424"], e: [0, 3, 9, 20, 46] };
const bolognaSky = { c: ["#ff6a3a", "#d84a40", "#8a2e50", "#3a2050", "#141230"], e: [0, 2, 7, 18, 44] };
const revealSky = { c: ["#7a2a26", "#5a1e2c", "#3a1630", "#1e1026", "#0a0814"], e: [0, 2, 7, 18, 44] };
const duskSky = { c: ["#ff7a4a", "#f05a62", "#b85a8e", "#5a62b0", "#2e3e88"], e: [0, 2, 7, 20, 48] };

// ---- the suns: pinned to WORLD bearings ----
/** a sun group: one per place, plus the cabin at sunset ("dusk", shot 6, its own sun) */
export type SunKey = Place | "dusk";
/** WORLD sun bearings per sun group (deg, atan2(z, x) of the horizontal vector TOWARD the sun) + elevations (deg).
 *  SETS: align the windows / their painted views with sunTravel(key): PLANE: (cam pass) the sun stands outside the
 *  LEFT windows (x -1.5), a little FORWARD of each window, el 26: it travels across + slightly aft, so the oval patches
 *  land on the aisle seat beside BEAN (backpack, cushion, magazine) where the aft-looking cameras see them; DUSK: the
 *  same side, lower (el 11); BOLOGNA: the crimson disc sits in the OCULUS, the light travels +z (slightly +x) and
 *  down into the room. EAR: the canal opening (up-left) is the source. */
export const SUN_BEARING: Record<SunKey, number> = { plane: 162, ear: -165, bologna: -96, dusk: 160 };
export const SUN_EL: Record<SunKey, number> = { plane: 26, ear: 42, bologna: 18, dusk: 11 };
/** unit WORLD direction the sunlight TRAVELS in (from the sun into the room) for a sun group */
export const sunTravel = (key: SunKey): V3 => {
  const b = (SUN_BEARING[key] * Math.PI) / 180, e = (SUN_EL[key] * Math.PI) / 180;
  return [-Math.cos(b) * Math.cos(e), -Math.sin(e), -Math.sin(b) * Math.cos(e)];
};
/** the sun group of a shot (shot 6 = "dusk", else its place) */
export const sunKeyOf = (id: number): SunKey => (id === 6 ? "dusk" : SHOTS[id - 1].place);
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
/** solved from the OWNER shot of each group (SUN_FROM: shot 3 uses shot 1's sun, shot 4 uses shot 2's) */
const sunOf = (id: number, key: SunKey) => ({ az: azFor(id, SUN_BEARING[key]), el: SUN_EL[key] });

// ---- light presets ----
const SUN_PLANE = sunOf(1, "plane"), SUN_EAR = sunOf(2, "ear"), SUN_BOL = sunOf(5, "bologna"), SUN_DUSK = sunOf(6, "dusk");
const cabin = mk(gold, { ...SUN_PLANE, lit: [1.95, 1.56, 1.08], shade: [0.22, 0.3, 0.66], lift: [0.03, 0.04, 0.095], term: 0.07, lambert: 0.28, sideK: 0.84,
  charTint: [1.0, 0.94, 0.84], sideTint: [0.78, 0.88, 1.08], charShade: 0.84, charGrad: 0.07, sunCol: "#ffd8a0", sunI: 5.2, sky: "#c8dcf6", ground: "#7a7088", hemiI: 0.46,
  fog: "#b8c4e4", actorShadow: true, bias: -0.0005, normalBias: 0.025 });
const peak = mk(cabin, { lit: [1.15, 1.75, 2.45], shade: [0.32, 0.08, 0.44], lift: [0.03, 0.01, 0.065], term: 0.05,
  charTint: [0.88, 1.0, 1.12], sideTint: [1.1, 0.58, 1.2], charShade: 0.64, sunCol: "#b8f4ff", sunI: 7.0, sky: "#5a8ad8", ground: "#4a1a5a", hemiI: 0.3,
  fog: "#3a3a8a" });
const dusk = mk(cabin, { ...SUN_DUSK, lit: [2.1, 1.28, 0.96], shade: [0.15, 0.2, 0.52], lift: [0.02, 0.03, 0.085], charTint: [1.04, 0.88, 0.84], sideTint: [0.7, 0.78, 1.12],
  charShade: 0.8, sunCol: "#ff9470", sunI: 5.0, sky: "#8a9ad8", ground: "#4a4468", hemiI: 0.38, fog: "#7a7aac" });
const ear = mk(gold, { ...SUN_EAR, lit: [2.0, 1.6, 1.15], shade: [0.34, 0.24, 0.46], lift: [0.05, 0.035, 0.065], term: 0.09, lambert: 0.35,
  charTint: [1.0, 0.94, 0.86], sideTint: [0.92, 0.86, 1.0], charShade: 0.86, sunCol: "#ffdcb4", sunI: 5.0, sky: "#ffc8b0", ground: "#a06a70", hemiI: 0.45,
  fog: "#6a4058", actorShadow: true, bias: -0.0004, normalBias: 0.02 });
const climb = mk(ear, { lit: [1.62, 1.6, 1.74], shade: [0.24, 0.24, 0.46], lift: [0.035, 0.04, 0.075], charTint: [0.94, 0.96, 1.03], sideTint: [0.82, 0.9, 1.1],
  sunCol: "#dce8ff", sunI: 4.6, sky: "#b8c4e0", ground: "#6a6080", hemiI: 0.4, fog: "#3a3a5e" });
const bulge = mk(ear, { lit: [2.0, 1.32, 1.5], shade: [0.3, 0.12, 0.4], lift: [0.045, 0.02, 0.06], charTint: [1.04, 0.92, 0.96], sideTint: [1.06, 0.72, 1.02],
  charShade: 0.8, sunCol: "#ffbcd4", sunI: 5.2, sky: "#e8a0c0", ground: "#8a3a68", hemiI: 0.4, fog: "#5a2448" });
const rush = mk(ear, { lit: [1.62, 1.95, 2.12], shade: [0.24, 0.32, 0.58], lift: [0.04, 0.065, 0.1], charTint: [0.95, 1.0, 1.06], sideTint: [0.8, 0.96, 1.12],
  sunCol: "#e4fcff", sunI: 5.6, sky: "#b8ecf8", ground: "#5a8aa8", hemiI: 0.5, fog: "#2a4a66" });
const balanced = mk(ear, { lit: [1.85, 1.62, 1.36], shade: [0.3, 0.28, 0.46], lift: [0.045, 0.045, 0.065], charTint: [1.0, 0.96, 0.9], sideTint: [0.9, 0.92, 1.02],
  sunCol: "#ffeedc", sunI: 4.6, sky: "#e0c8b8", ground: "#8a7078", hemiI: 0.44, fog: "#4a3a48" });
const bologna = mk(gold, { ...SUN_BOL, lit: [2.25, 1.22, 0.82], shade: [0.1, 0.1, 0.32], lift: [0.018, 0.016, 0.055], term: 0.06, lambert: 0.3,
  charTint: [1.04, 0.9, 0.8], sideTint: [0.68, 0.72, 1.1], charShade: 0.74, sunCol: "#ff6a44", sunI: 5.8, sky: "#4a3a6a", ground: "#3a2620", hemiI: 0.32,
  fog: "#2a1e3e", actorShadow: true, bias: -0.0004, normalBias: 0.02 });
const reveal = mk(bologna, { lit: [1.55, 0.95, 0.68], shade: [0.05, 0.05, 0.17], lift: [0.008, 0.008, 0.028], charTint: [1.02, 0.88, 0.74], sideTint: [0.5, 0.52, 0.92],
  charShade: 0.62, sunCol: "#b8402c", sunI: 3.4, sky: "#26182e", ground: "#1a1210", hemiI: 0.2, fog: "#140e1e" });

const L = (P: LightPreset, sky: LookDef["sky"], sat: number, near: number, far: number, bounce: C3, sunDisc = false, shadowMin = 8): LookDef =>
  ({ light: P, sky, fog: [P.fog, near, far], sat, bounce, sunAz: P.az, sunEl: P.el, sunDisc, near: 0.05, shadowMin });
// fog = a BLUE / indigo distance haze (never beige) that only starts past each set's depth, so faces + text stay clean
export const LOOKS: Record<Look, LookDef> = {
  cabin: L(cabin, cabinSky, 1.06, 9, 60, [0.035, 0.026, 0.014]),
  ear: L(ear, earSky, 1.1, 8, 60, [0.06, 0.035, 0.025]),
  climb: L(climb, climbSky, 1.02, 8, 60, [0.03, 0.03, 0.045]),
  bulge: L(bulge, bulgeSky, 1.1, 8, 55, [0.05, 0.02, 0.04]),
  rush: L(rush, rushSky, 1.08, 8, 60, [0.03, 0.05, 0.06]),
  peak: L(peak, peakSky, 1.18, 4.5, 40, [0.02, 0.01, 0.05]),
  balanced: L(balanced, balancedSky, 1.04, 8, 60, [0.04, 0.035, 0.035]),
  bologna: L(bologna, bolognaSky, 1.06, 7, 45, [0.04, 0.018, 0.014]),
  reveal: L(reveal, revealSky, 1.0, 6, 35, [0.02, 0.01, 0.008]),
  dusk: L(dusk, duskSky, 1.08, 9, 60, [0.04, 0.022, 0.022]),
};
