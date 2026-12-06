// "Blind Spot" per-look light rigs (OWNER: agent a, sets + looks). RULE 3: a low sun, long shadows, blue shade, haze; the light
// CHANGES when the story turns. Sun azimuths are CAMERA-RELATIVE (bridge/lights.ts): 0 = ahead (backlight), +90 = screen right,
// 180 = behind the camera; world.ts freezes the sun per shot from the shot's mean view direction (SUN_FROM shares a sun between
// shots). Every sun is PINNED TO A WORLD BEARING (SUN_BEARING / SUN_EL) and its camera-relative az is SOLVED from the owner shot's
// mean view, so the light stays locked whatever the cameras do. Skies: 5 stops c[i] at elevation e[i] deg, ON-SCREEN colours
// (world.ts pre-inverts the tone map). lit / shade / lift are linear multipliers for the world two-tone (bridge/shade.ts TONE);
// charTint / sideTint / charShade tint the character cards (CHAR). lightfx reads sunTravel(key).
//
// The colour arc: "street" (THE STREET in the LOW GOLDEN SUN: the sun low down the street ahead-left of the hook's POV, long shadows
// of BEAN, lamp posts + bollards across the cobbles toward the camera, BLUE shade on the shaded house fronts, warm haze down the
// street; a clear sky gradient, a few painted clouds) -> HARD CUT "meme" (THE PEAK: the same street, punchier + more saturated; the
// cards near-neutral) -> HARD CUT "eye" (INSIDE THE EYE: the warm low sun pours through THE PUPIL window high behind-left of the
// cameras: a golden shaft through the jelly onto the sensor stadium (long shadows of the little beans + their dishes on the tiers),
// blue-violet shade in the depths, haze in the jelly) -> HARD CUT "house" (THE BRAIN CINEMA before the show: warm sconce light, red
// velvet, a dim blue ceiling) -> **THE TURN (540-552, still camera) "proj": the projectionist's SWITCH kills the sconces; THE PROJECTOR
// bangs on: a cool blue-white key from the BOOTH behind the audience toward the screen (the beam in the haze = lightfx), the screen
// glowing, the house deep blue with a cool fill (every face still reads)** -> HARD CUT "street" (FOLLOW + THE LOOP: EXACTLY the hook's
// look: frame 959 flows into frame 0).
// SUN GROUPS (equal az/el inside each, so ramps + shared suns never move a shadow):
//   street : street + meme (shots 1-4, 10; SUN_FROM 2:1, 3:1, 4:1, 10:1). Low (10 deg), ahead-left down the street (bearing ~250).
//   eye    : eye (5). From THE PUPIL (story PUPIL_L) down onto the patch: high behind-left of the cameras (bearing 109, 16 deg = PUPIL_L -> OPTIC_L).
//   house  : house (6's start). SAME direction as proj (bearing 90, 12 deg: from the booth/back wall) so THE TURN never swings a shadow; the look change is colour.
//   proj   : proj (6 after the ramp, 7-9; SUN_FROM 7:6, 8:6, 9:6). The projector's direction: from PROJ_L toward the screen (bearing
//            ~90 = from behind the screen cameras, a touch down: shadows forward toward the screen).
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

// ---- skies (on-screen colours, elevation stops in degrees; the street has a real sky; the eye + the cinema are interiors) ----
const streetSky = { c: ["#ffe0a0", "#ffd49a", "#f8c8a8", "#a8c8f0", "#6a98e0"], e: [0, 3, 9, 22, 50] };
const memeSky = { c: ["#ffc070", "#ffa070", "#e890a8", "#7a9ae0", "#4a6ad0"], e: [0, 3, 9, 22, 50] };
const eyeSky = { c: ["#3a1a2a", "#2a1428", "#201024", "#180c20", "#100818"], e: [0, 3, 9, 22, 50] };
const houseSky = { c: ["#3a2030", "#2a1828", "#201424", "#181020", "#100a18"], e: [0, 3, 9, 22, 50] };
const projSky = { c: ["#1a1838", "#141430", "#101028", "#0c0c20", "#080818"], e: [0, 3, 9, 22, 50] };

// ---- the suns: pinned to WORLD bearings ----
export type SunKey = "street" | "eye" | "house" | "proj";
/** WORLD sun bearings per sun group (deg, atan2(z, x) of the horizontal vector TOWARD the sun) + elevations (deg). 270 = straight
 *  down the street (-z), 180 = -x, 90 = +z, 0 = +x. */
export const SUN_BEARING: Record<SunKey, number> = { street: 250, eye: 109, house: 90, proj: 90 };
export const SUN_EL: Record<SunKey, number> = { street: 10, eye: 16, house: 12, proj: 12 };
/** unit WORLD direction the light TRAVELS in (from the sun into the scene) for a sun group */
export const sunTravel = (key: SunKey): V3 => {
  const b = (SUN_BEARING[key] * Math.PI) / 180, e = (SUN_EL[key] * Math.PI) / 180;
  return [-Math.cos(b) * Math.cos(e), -Math.sin(e), -Math.sin(b) * Math.cos(e)];
};
const KEY_OF: Record<Look, SunKey> = { street: "street", meme: "street", eye: "eye", house: "house", proj: "proj" };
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
const SUN_STREET = sunOf(1, "street"), SUN_EYE = sunOf(5, "eye"), SUN_HOUSE = sunOf(6, "house"), SUN_PROJ = sunOf(6, "proj");
// the street in the low golden sun: gold light + blue shade; the cards near-neutral (no orange face)
const street = mk(gold, { ...SUN_STREET, lit: [2.05, 1.58, 1.06], shade: [0.48, 0.56, 0.94], lift: [0.06, 0.065, 0.1], term: 0.07, lambert: 0.28, sideK: 0.84,
  charTint: [1.0, 0.98, 0.95], sideTint: [0.88, 0.92, 1.04], charShade: 0.9, charGrad: 0.05, sunCol: "#ffcf8a", sunI: 4.4, sky: "#c8d8f0", ground: "#6a5a4a", hemiI: 0.8,
  fog: "#f0d0a8", actorShadow: true, bias: -0.0005, normalBias: 0.025 });
// THE PEAK: punchier + more saturated; the cards stay near-neutral (the drawing carries the comedy)
const meme = mk(street, { lit: [2.2, 1.5, 1.0], shade: [0.36, 0.34, 0.7], lift: [0.035, 0.028, 0.07], term: 0.05, // (QA fix B11) a darker backdrop: the meme pops
  charTint: [1.0, 0.99, 0.98], sideTint: [0.96, 0.95, 1.0], charShade: 0.92, charGrad: 0.03, sunI: 4.8, hemiI: 0.8, fog: "#f0b890" });
// INSIDE THE EYE: the pupil's warm shaft onto the sensor stadium, blue-violet depths
const eye = mk(gold, { ...SUN_EYE, lit: [2.0, 1.5, 1.05], shade: [0.42, 0.4, 0.78], lift: [0.06, 0.04, 0.09], term: 0.08, lambert: 0.3, sideK: 0.86,
  charTint: [1.0, 0.98, 0.96], sideTint: [0.88, 0.9, 1.05], charShade: 0.9, charGrad: 0.05, sunCol: "#ffd08a", sunI: 3.8, sky: "#b89ac8", ground: "#6a3a4a", hemiI: 0.75,
  fog: "#3a2034", actorShadow: true, bias: -0.0005, normalBias: 0.025 });
// THE BRAIN CINEMA before the show: warm sconces, red velvet
const house = mk(gold, { ...SUN_HOUSE, lit: [1.95, 1.45, 1.02], shade: [0.44, 0.42, 0.72], lift: [0.05, 0.045, 0.085], term: 0.08, lambert: 0.3, sideK: 0.86,
  charTint: [1.0, 0.98, 0.95], sideTint: [0.88, 0.9, 1.04], charShade: 0.9, charGrad: 0.05, sunCol: "#ffc878", sunI: 3.2, sky: "#a89ac8", ground: "#5a3a3a", hemiI: 0.7,
  fog: "#3a2434", actorShadow: true, bias: -0.0005, normalBias: 0.025 });
// THE TURN -> the PROJECTOR: a cool blue-white key from the booth, the house deep blue with a cool fill (faces + signs read)
const proj = mk(house, { ...SUN_PROJ, lit: [1.7, 1.95, 2.3], shade: [0.24, 0.26, 0.56], lift: [0.03, 0.035, 0.08], term: 0.05, sunCol: "#d8ecff", sunI: 4.2, sky: "#3a4a90", ground: "#1a1838", hemiI: 0.5,
  charTint: [0.97, 0.99, 1.04], sideTint: [0.84, 0.9, 1.12], charShade: 0.86, charGrad: 0.05, fog: "#141030" });
const L = (P: LightPreset, sky: LookDef["sky"], sat: number, near: number, far: number, bounce: C3, sunDisc = false, shadowMin = 8, cardGain = 1.03): LookDef =>
  ({ light: P, sky, fog: [P.fog, near, far], sat, bounce, sunAz: P.az, sunEl: P.el, sunDisc, near: 0.03, shadowMin, cardGain });
// fog = a distance haze that only starts past each set's depth, so faces + text stay clean (the visible haze is lightfx).
export const LOOKS: Record<Look, LookDef> = {
  street: L(street, streetSky, 1.08, 30, 160, [0.16, 0.11, 0.06], false, 45),
  meme: L(meme, memeSky, 1.2, 30, 160, [0.14, 0.08, 0.06], false, 45),
  eye: L(eye, eyeSky, 1.08, 14, 70, [0.12, 0.07, 0.06], false, 14),
  house: L(house, houseSky, 1.08, 14, 70, [0.12, 0.08, 0.06], false, 16),
  proj: L(proj, projSky, 1.08, 14, 70, [0.03, 0.04, 0.08], false, 16),
};
