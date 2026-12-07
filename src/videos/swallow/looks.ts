// "Trapdoor Throat" per-look light rigs (OWNER: agent a, sets + looks). RULE 3: a low sun, long shadows, blue shade, haze; the light
// CHANGES when the story turns. Sun azimuths are CAMERA-RELATIVE (bridge/lights.ts): 0 = ahead (backlight), +90 = screen right, 180 =
// behind the camera; world.ts freezes the sun per shot from the shot's mean view direction (SUN_FROM shares a sun between shots). Every
// sun is PINNED TO A WORLD BEARING (SUN_BEARING / SUN_EL) and its camera-relative az is SOLVED from the owner shot's mean view, so the
// light stays locked whatever the cameras do. Skies: 5 stops c[i] at elevation e[i] deg, ON-SCREEN colours (world.ts pre-inverts the tone
// map). lit / shade / lift are linear multipliers for the world two-tone (bridge/shade.ts TONE); charTint / sideTint / charShade tint the
// character cards (CHAR). lightfx reads sunTravel(key).
//
// The colour arc: "sun" (THE PICNIC in the LOW GOLDEN SUN sinking over the valley ahead-left of the front cameras: long shadows across
// the grass toward the camera, BLUE shade under the table, warm haze over the far hills, a glowing clean sky behind BEAN's head (frame
// 0's barrier + air beans must read against it)) -> HARD CUT "throat" (THE TRAPDOOR THROAT: the low sun from the front-right through
// the open cut + an ear window, warm on the crossing, BLUE shade down the pipes, a warm hazy sky outside) -> HARD CUT **"dusk" (THE
// NURSERY, curtains shut: COOL, DIM, BLUE; a thin gold slit) -> THE TURN (572-586, still camera) "nursery": BEAN flings the curtains
// open: the LOW SUN pours in (a hot golden window-shaped shaft, long shadows; contrast UP, the shade stays blue)** -> HARD CUT "baby"
// (THE BABY THROAT: warm, milky, soft pastel, caustic glints on the milk) -> HARD CUT "meme" (THE PEAK: the sunny nursery, punchier +
// saturated, a hot backlight: sunglasses weather; cards near-neutral, never murky) -> HARD CUT "sun" (FOLLOW + THE LOOP: EXACTLY the
// hook's look: 1039 -> 0).
// SUN GROUPS (equal az/el inside each, so ramps + shared suns never move a shadow):
//   sun     : sun (shots 1, 2, 7; SUN_FROM 2:1, 7:1). Low (9 deg), over the valley ahead-left (bearing ~259).
//   throat  : throat (3). From the front-right of the cut-away (outside +x +z) (bearing ~55, 20 deg).
//   nursery : dusk + nursery + meme (4, 6; SUN_FROM 6:4): low (12 deg) beyond the window on the back wall, from back-left so the
//             shaft lands across the floor onto the crib screen-right (bearing ~235). In "dusk" the shut curtains block it (the world
//             shadow map: the curtains cast shadows) and the rig is cool + dim; the ramp warms it as the curtains open.
//   baby    : baby (5). Front-right, a touch higher (bearing ~50, 18 deg).
// NO hard shadow edge may cross a face (world.ts: character cards receive no sun shadows).
// LEAD PLACEHOLDER: first-pass values (hum's tuned rigs re-mapped); agent a tunes all six against RULE 3.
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

// ---- skies (on-screen colours, elevation stops in degrees) ----
const sunSky = { c: ["#ffe0a0", "#ffd49a", "#f8c8a8", "#a8c8f0", "#6a98e0"], e: [0, 3, 9, 22, 50] };
const throatSky = { c: ["#ffd8a8", "#ffc8a0", "#f0b0b0", "#a0b0e0", "#6a80d0"], e: [0, 3, 9, 22, 50] };
const duskSky = { c: ["#e0a888", "#b08aa8", "#6a6aa8", "#3a4a8a", "#23305e"], e: [0, 3, 9, 22, 50] };
const nurserySky = { c: ["#ffc070", "#ffa878", "#f0a0a8", "#9aa0e0", "#6a78d0"], e: [0, 3, 9, 22, 50] };
const babySky = { c: ["#ffe8c8", "#ffd8c0", "#f8c8d0", "#b8c8f0", "#8aa8e8"], e: [0, 3, 9, 22, 50] };
const memeSky = { c: ["#ffd890", "#ffc088", "#f8b0a0", "#98b8f0", "#5a8ae0"], e: [0, 3, 9, 22, 50] };

// ---- the suns: pinned to WORLD bearings ----
export type SunKey = "sun" | "throat" | "nursery" | "baby";
/** WORLD sun bearings per sun group (deg, atan2(z, x) of the horizontal vector TOWARD the sun) + elevations (deg). 270 = -z (beyond the
 *  picnic / behind the cut-aways / beyond the nursery window), 180 = -x, 90 = +z (the cameras' side), 0 = +x (in front of the faces). */
export const SUN_BEARING: Record<SunKey, number> = { sun: 244, throat: 55, nursery: 235, baby: 50 };
export const SUN_EL: Record<SunKey, number> = { sun: 7, throat: 20, nursery: 32, baby: 18 };
/** unit WORLD direction the light TRAVELS in (from the sun into the scene) for a sun group */
export const sunTravel = (key: SunKey): V3 => {
  const b = (SUN_BEARING[key] * Math.PI) / 180, e = (SUN_EL[key] * Math.PI) / 180;
  return [-Math.cos(b) * Math.cos(e), -Math.sin(e), -Math.sin(b) * Math.cos(e)];
};
const KEY_OF: Record<Look, SunKey> = { sun: "sun", throat: "throat", dusk: "nursery", nursery: "nursery", meme: "nursery", baby: "baby" };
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
const SUN_SUN = sunOf(1, "sun"), SUN_THROAT = sunOf(3, "throat"), SUN_NURSERY = sunOf(4, "nursery"), SUN_BABY = sunOf(5, "baby");
// the picnic in the low golden sun: gold light + blue shade; the cards near-neutral (no orange face)
const sun = mk(gold, { ...SUN_SUN, lit: [2.05, 1.58, 1.06], shade: [0.52, 0.57, 0.86], lift: [0.06, 0.065, 0.1], term: 0.07, lambert: 0.28, sideK: 0.84,
  charTint: [1.0, 0.98, 0.95], sideTint: [0.88, 0.92, 1.04], charShade: 0.9, charGrad: 0.05, sunCol: "#ffcf8a", sunI: 4.4, sky: "#c8d8f0", ground: "#5a6a4a", hemiI: 0.8,
  fog: "#f0d0a8", actorShadow: true, bias: -0.0005, normalBias: 0.025 });
// THE THROAT: the low sun from the front-right, blue shade down the pipes
const throat = mk(gold, { ...SUN_THROAT, lit: [1.85, 1.48, 1.1], shade: [0.6, 0.6, 0.9], lift: [0.07, 0.065, 0.1], term: 0.08, lambert: 0.3, sideK: 0.86,
  charTint: [1.0, 0.98, 0.96], sideTint: [0.88, 0.9, 1.05], charShade: 0.9, charGrad: 0.05, sunCol: "#ffd08a", sunI: 3.6, sky: "#b8b0d8", ground: "#6a4a4a", hemiI: 0.8,
  fog: "#f0c8b0", actorShadow: true, bias: -0.0005, normalBias: 0.025 });
// THE NURSERY AT DUSK (curtains shut): cool, dim, blue; faces stay readable (never grey: the cards keep their gain)
const dusk = mk(gold, { ...SUN_NURSERY, lit: [0.95, 0.95, 1.2], shade: [0.3, 0.35, 0.68], lift: [0.05, 0.06, 0.12], term: 0.08, lambert: 0.3, sideK: 0.86,
  charTint: [0.94, 0.96, 1.04], sideTint: [0.86, 0.9, 1.08], charShade: 0.88, charGrad: 0.05, sunCol: "#ffc080", sunI: 1.2, sky: "#7a88c8", ground: "#4a4a6a", hemiI: 0.95,
  fog: "#7a80b0", actorShadow: true, bias: -0.0005, normalBias: 0.025 });
// THE TURN -> the sunny nursery: the curtains open, the low sun POURS in: hotter, more contrast (the shade stays blue)
const nursery = mk(dusk, { lit: [2.4, 1.72, 1.06], shade: [0.56, 0.53, 0.8], lift: [0.07, 0.06, 0.08], term: 0.06, sunCol: "#ffc070", sunI: 4.8, hemiI: 0.75,
  charTint: [1.0, 0.98, 0.95], sideTint: [0.86, 0.88, 1.08], charShade: 0.9, charGrad: 0.05, sky: "#c8c0e0", ground: "#6a5a4a", fog: "#f0c098" });
// THE BABY THROAT: warm, milky, soft
const baby = mk(throat, { ...SUN_BABY, lit: [2.0, 1.62, 1.18], shade: [0.5, 0.5, 0.82], lift: [0.045, 0.045, 0.075], sunCol: "#ffe0a8", sunI: 3.6, hemiI: 0.8, fog: "#f8e0d0" }); // (QA-B fix 13) less lift: deeper shade, not milky
// THE PEAK: the sunny nursery, punchier + more saturated; the cards near-neutral (the drawing carries the comedy)
const meme = mk(nursery, { lit: [2.3, 1.7, 1.1], shade: [0.62, 0.58, 0.84], lift: [0.05, 0.05, 0.09], term: 0.05,
  charTint: [1.0, 0.99, 0.98], sideTint: [0.94, 0.95, 1.02], charShade: 0.92, charGrad: 0.03, sunI: 4.6, hemiI: 0.85 });
const L = (P: LightPreset, sky: LookDef["sky"], sat: number, near: number, far: number, bounce: C3, sunDisc = false, shadowMin = 8, cardGain = 1.03): LookDef =>
  ({ light: P, sky, fog: [P.fog, near, far], sat, bounce, sunAz: P.az, sunEl: P.el, sunDisc, near: 0.03, shadowMin, cardGain });
// fog = a distance haze that only starts past each set's depth, so faces + text stay clean (the visible haze is lightfx).
export const LOOKS: Record<Look, LookDef> = {
  sun: L(sun, sunSky, 1.08, 120, 4200, [0.16, 0.11, 0.06], true),
  throat: L(throat, throatSky, 1.08, 18, 90, [0.14, 0.09, 0.07]),
  dusk: L(dusk, duskSky, 1.0, 18, 90, [0.06, 0.06, 0.1]),
  nursery: L(nursery, nurserySky, 1.1, 18, 90, [0.16, 0.1, 0.06]),
  baby: L(baby, babySky, 1.14, 18, 90, [0.12, 0.09, 0.07]),
  meme: L(meme, memeSky, 1.16, 18, 90, [0.14, 0.1, 0.07]),
};
