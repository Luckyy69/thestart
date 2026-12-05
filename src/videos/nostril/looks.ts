// "Nose Shifts" per-look light rigs (OWNER: agent a, sets + looks). RULE 3: a low sun, long shadows, blue shade, haze; the light
// CHANGES when the story turns. Sun azimuths are CAMERA-RELATIVE (bridge/lights.ts): 0 = ahead (backlight), +90 = screen right,
// 180 = behind the camera; world.ts freezes the sun per shot from the shot's mean view direction (SUN_FROM shares a sun between
// shots). Every sun is PINNED TO A WORLD BEARING (SUN_BEARING / SUN_EL) and its camera-relative az is SOLVED from the owner shot's
// mean view, so the light stays locked whatever the cameras do. Skies: 5 stops c[i] at elevation e[i] deg, ON-SCREEN colours
// (world.ts pre-inverts the tone map). lit / shade / lift are linear multipliers for the world two-tone (bridge/shade.ts TONE);
// charTint / sideTint / charShade tint the character cards (CHAR). lightfx reads sunTravel(key).
//
// FIRST PASS (lead; re-pointed from butterfly). The colour arc: "street" (golden hour: the low sun from screen-left, long shadows
// to screen-right, BLUE shade, a warm haze, gold leaves) -> HARD CUT "hq" (NOSE HQ: the low sun POURS IN through the working nostril
// tunnel at the back: long golden shafts toward the camera, blue shade, dusty haze) -> HARD CUT "meme" (THE PEAK: the street re-lit as
// a roaring wind tunnel: hotter, harsher, a violet shade) -> HARD CUT "hq" -> **THE TURN (481-497, still camera) "lab": the blinds
// drop over the tunnels, the sun dies, cool blue LAB lamps + violet beaker glows: a blue-violet smell lab** -> HARD CUT "night" (the
// bedroom: cool moonlight through the window + a warm bedside lamp) -> NOSE IRIS "tilt" (the tilted HQ at night: moonlight down the
// tunnels + warm work lamps) -> HARD CUT "street" (golden again: the button).
// SUN GROUPS (equal az/el inside each, so ramps + shared suns never move a shadow):
//   street : street = meme (shots 1, 2, 6, 11; SUN_FROM 2:1, 6:1, 11:1). Low (10 deg) from screen-left, a little in front of BEAN.
//   hq     : hq = lab (shots 3, 4, 5, 7, 8; SUN_FROM 4:3, 5:3, 7:3, 8:3). Low (12 deg) from BEHIND the front wall (through the tunnels:
//            backlight, long shadows toward the camera).
//   bed    : night (shot 9). The moon through the back window, high-ish (28 deg) from behind-left.
//   tilt   : tilt (shot 10). The moon down the tunnels (behind the front wall), 15 deg.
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

// ---- skies (on-screen colours, elevation stops in degrees; interiors: only seen through openings) ----
const streetSky = { c: ["#ffd49a", "#ffc48a", "#f4b8a0", "#9ec0e8", "#5a8ad8"], e: [0, 3, 9, 22, 50] };
const memeSky = { c: ["#ffe08a", "#ffb86a", "#f08ab0", "#9a6ad8", "#3a2a78"], e: [0, 3, 9, 22, 50] };
const hqSky = { c: ["#ffe0a8", "#ffd0a0", "#f8c0b0", "#a8c8f0", "#6a98e0"], e: [0, 3, 9, 22, 50] };
const labSky = { c: ["#4a6ab8", "#3a58a8", "#2a4490", "#1e3070", "#121c48"], e: [0, 3, 9, 22, 50] };
const nightSky = { c: ["#2a4a7a", "#1e3466", "#162650", "#0e1a3a", "#080e24"], e: [0, 3, 9, 22, 50] };
const tiltSky = { c: ["#2a4a80", "#20386c", "#182a58", "#101e40", "#0a1228"], e: [0, 3, 9, 22, 50] };

// ---- the suns: pinned to WORLD bearings ----
export type SunKey = "street" | "hq" | "bed" | "tilt";
/** WORLD sun bearings per sun group (deg, atan2(z, x) of the horizontal vector TOWARD the sun) + elevations (deg) */
export const SUN_BEARING: Record<SunKey, number> = { street: 159, hq: 272, bed: 235, tilt: 272 };
export const SUN_EL: Record<SunKey, number> = { street: 10, hq: 12, bed: 28, tilt: 15 };
/** unit WORLD direction the light TRAVELS in (from the sun into the scene) for a sun group */
export const sunTravel = (key: SunKey): V3 => {
  const b = (SUN_BEARING[key] * Math.PI) / 180, e = (SUN_EL[key] * Math.PI) / 180;
  return [-Math.cos(b) * Math.cos(e), -Math.sin(e), -Math.sin(b) * Math.cos(e)];
};
const KEY_OF: Record<Look, SunKey> = { street: "street", meme: "street", hq: "hq", lab: "hq", night: "bed", tilt: "tilt" };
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
/** solved from the OWNER shot of each group (SUN_FROM: 2, 6, 11 use shot 1's sun; 4, 5, 7, 8 use 3's) */
const sunOf = (id: number, key: SunKey) => ({ az: azFor(id, SUN_BEARING[key]), el: SUN_EL[key] });

// ---- light presets ----
const SUN_STREET = sunOf(1, "street"), SUN_HQ = sunOf(3, "hq"), SUN_BED = sunOf(9, "bed"), SUN_TILT = sunOf(10, "tilt");
// the street at golden hour: a low warm sun, BLUE shade
const street = mk(gold, { ...SUN_STREET, lit: [1.95, 1.55, 1.08], shade: [0.22, 0.28, 0.52], lift: [0.04, 0.045, 0.08], term: 0.07, lambert: 0.28, sideK: 0.84,
  charTint: [1.0, 0.95, 0.88], sideTint: [0.8, 0.9, 1.08], charShade: 0.86, charGrad: 0.07, sunCol: "#ffd49a", sunI: 4.4, sky: "#c8d8f0", ground: "#6a5a4a", hemiI: 0.7,
  fog: "#e8c8a8", actorShadow: true, bias: -0.0005, normalBias: 0.025 });
// THE PEAK: the street as a roaring wind tunnel: hotter key, violet shade
const meme = mk(street, { lit: [2.2, 1.6, 0.95], shade: [0.34, 0.16, 0.5], lift: [0.05, 0.03, 0.07], term: 0.05,
  charTint: [1.02, 0.96, 0.9], sideTint: [1.05, 0.78, 1.15], charShade: 0.78, sunCol: "#ffc870", sunI: 5.6, sky: "#d89ad8", ground: "#4a2a4a", hemiI: 0.55, fog: "#e8a8b8" });
// NOSE HQ: the low gold pouring in through the tunnels (backlight), blue shade, dusty haze
const hq = mk(gold, { ...SUN_HQ, lit: [1.9, 1.45, 1.05], shade: [0.5, 0.43, 0.64], lift: [0.06, 0.05, 0.075], term: 0.08, lambert: 0.3, sideK: 0.86,
  charTint: [1.0, 0.96, 0.9], sideTint: [0.82, 0.88, 1.06], charShade: 0.86, charGrad: 0.06, sunCol: "#ffcf8a", sunI: 4.0, sky: "#f0c8d0", ground: "#6a4a4a", hemiI: 0.8,
  fog: "#c89898", actorShadow: true, bias: -0.0005, normalBias: 0.025 });
// THE TURN -> the smell lab: the sun gone, cool blue lab lamps + violet glows
const lab = mk(hq, { lit: [0.75, 0.95, 1.45], shade: [0.24, 0.27, 0.55], lift: [0.035, 0.04, 0.09], term: 0.08,
  charTint: [0.9, 0.97, 1.08], sideTint: [0.85, 0.8, 1.2], charShade: 0.82, sunCol: "#8ab8ff", sunI: 1.6, sky: "#7a8ad8", ground: "#1a1a40", hemiI: 0.85, fog: "#2a2a5a" });
// the bedroom at night: cool moonlight + (lightfx) a warm lamp
const night = mk(gold, { ...SUN_BED, lit: [0.8, 0.95, 1.45], shade: [0.2, 0.23, 0.46], lift: [0.03, 0.035, 0.075], term: 0.08, lambert: 0.3, sideK: 0.86,
  charTint: [0.92, 0.96, 1.06], sideTint: [0.76, 0.86, 1.18], charShade: 0.82, charGrad: 0.06, sunCol: "#a8c8ff", sunI: 2.2, sky: "#3a5a9a", ground: "#1a1a30", hemiI: 0.7,
  fog: "#142040", actorShadow: true, bias: -0.0005, normalBias: 0.025 });
// the tilted HQ at night: moonlight down the tunnels + warm work lamps
const tilt = mk(gold, { ...SUN_TILT, lit: [0.85, 0.95, 1.35], shade: [0.19, 0.21, 0.47], lift: [0.03, 0.035, 0.075], term: 0.08, lambert: 0.3, sideK: 0.86,
  charTint: [0.95, 0.96, 1.04], sideTint: [0.8, 0.86, 1.14], charShade: 0.84, charGrad: 0.06, sunCol: "#a8c8ff", sunI: 2.6, sky: "#5a6aa8", ground: "#2a1a30", hemiI: 0.8,
  fog: "#2a2040", actorShadow: true, bias: -0.0005, normalBias: 0.025 });
const L = (P: LightPreset, sky: LookDef["sky"], sat: number, near: number, far: number, bounce: C3, sunDisc = false, shadowMin = 8, cardGain = 1.03): LookDef =>
  ({ light: P, sky, fog: [P.fog, near, far], sat, bounce, sunAz: P.az, sunEl: P.el, sunDisc, near: 0.03, shadowMin, cardGain });
// fog = a distance haze that only starts past each set's depth, so faces + text stay clean (the visible haze is lightfx).
export const LOOKS: Record<Look, LookDef> = {
  street: L(street, streetSky, 1.06, 16, 90, [0.035, 0.03, 0.022]),
  meme: L(meme, memeSky, 1.2, 16, 90, [0.04, 0.03, 0.03]),
  hq: L(hq, hqSky, 1.05, 12, 60, [0.035, 0.026, 0.024]),
  lab: L(lab, labSky, 1.08, 12, 60, [0.012, 0.016, 0.045]),
  night: L(night, nightSky, 1.04, 12, 60, [0.01, 0.016, 0.04]),
  tilt: L(tilt, tiltSky, 1.04, 12, 60, [0.016, 0.016, 0.035]),
};
