// OWNER: agent a (sets + looks). The per-look light rigs. Every look is RICH + saturated with a clear dark / light pattern (G3). The key light = a WORLD bearing (sunAz: deg toward the
// light, 90 = from the lens side (+z), 180 = from the screen-left) + an elevation; outdoors it never swings (the visible SUN DISC is sets_sky's: story sunDeg).
//   gold    the storybook farm in low golden light: warm key, violet-blue shade, honey -> rose -> blue sky.
//   hush    THE MEANING IS OFF (296-341): the same yard with the colour washed out to pale lilac-cream; soft, never grey mud; faces stay warm.
//   dusk    the tipped E stands in front of the sun (341-374): deep plum shade, a hot orange rim of sky.
//   school  the schoolroom: honey light through round windows, blue plaster, green board, red-brown wood.
//   violet  the hill at dusk: violet -> magenta -> amber horizon, big stars, a warm key so skin stays skin.
import * as THREE from "three";
import { LIGHTS, LightPreset } from "../bridge/lights";
import { Look } from "./story";
type C3 = [number, number, number];
export type LookDef = { light: LightPreset; sky: { c: string[]; e: number[] }; fog: [string, number, number]; sat: number; bounce: C3; sunAz: number; sunEl: number; near: number; shadowMin: number; cardGain: number };
/** unit vector TOWARD the key light */
export const keyDir = (L: { sunAz: number; sunEl: number }) => { const b = THREE.MathUtils.degToRad(L.sunAz), e = THREE.MathUtils.degToRad(L.sunEl); return new THREE.Vector3(Math.cos(b) * Math.cos(e), Math.sin(e), Math.sin(b) * Math.cos(e)); };
const mk = (o: Partial<LightPreset>): LightPreset => ({ ...LIGHTS.golden, term: 0.1, lambert: 0.35, sideK: 0.9, charGrad: 0.05, actorShadow: true, bias: -0.0005, normalBias: 0.025, ...o });
const goldL = mk({ lit: [1.56, 1.3, 0.96], shade: [0.58, 0.48, 0.8], lift: [0.05, 0.03, 0.07], charTint: [1.04, 0.99, 0.94], sideTint: [0.92, 0.9, 1.06], charShade: 0.92, sunCol: "#ffc878", sunI: 3.2, sky: "#8f9cf0", ground: "#c07a3a", hemiI: 0.85, fog: "#ffc89a" });
const hushL = mk({ ...goldL, lit: [1.3, 1.22, 1.3], shade: [0.66, 0.62, 0.86], charTint: [1.0, 0.97, 1.0], sunCol: "#fff0f0", sunI: 2.4, fog: "#d8d0ea" });
const duskL = mk({ ...goldL, lit: [0.96, 0.62, 0.86], shade: [0.42, 0.3, 0.66], lift: [0.05, 0.02, 0.08], charTint: [0.98, 0.88, 0.98], sideTint: [0.86, 0.82, 1.1], sunCol: "#ff8a70", sunI: 1.7, fog: "#d8708a" });
const schoolL = mk({ lit: [1.46, 1.24, 0.98], shade: [0.56, 0.5, 0.76], lift: [0.06, 0.04, 0.05], charTint: [1.02, 0.98, 0.95], sideTint: [0.94, 0.92, 1.02], charShade: 0.92, sunCol: "#ffd694", sunI: 2.3, sky: "#e8dcf0", ground: "#b06a5a", hemiI: 1.1, fog: "#5a78b8" });
const violetL = mk({ lit: [1.36, 1.02, 1.3], shade: [0.48, 0.36, 0.86], lift: [0.05, 0.03, 0.11], charTint: [1.0, 0.93, 1.03], sideTint: [0.84, 0.82, 1.14], charShade: 0.92, sunCol: "#ffc0d0", sunI: 2.5, sky: "#8a6af0", ground: "#4a6ac8", hemiI: 0.9, fog: "#9a5ac8" });
const L = (light: LightPreset, c: string[], e: number[], sat: number, fog: [string, number, number], sunAz: number, sunEl: number, bounce: C3): LookDef => ({ light, sky: { c, e }, fog, sat, bounce, sunAz, sunEl, near: 0.05, shadowMin: 6, cardGain: 1.03 });
const SK = [0, 7, 15, 26, 46];
export const LOOKS: Record<Look, LookDef> = {
  gold: L(goldL, ["#ffe07a", "#ffc070", "#ff9fa6", "#7fb4ff", "#3a78f0"], SK, 1.14, [goldL.fog, 40, 300], 128, 36, [0.16, 0.09, 0.05]),
  hush: L(hushL, ["#f6eef4", "#e8dcf0", "#d2c8ea", "#b4b2e0", "#9298d4"], SK, 0.42, [hushL.fog, 40, 300], 128, 36, [0.1, 0.08, 0.12]),
  dusk: L(duskL, ["#ffb050", "#ff6a5a", "#d84a86", "#7c3ca8", "#3c2a88"], SK, 1.16, [duskL.fog, 40, 300], 128, 36, [0.12, 0.05, 0.08]),
  school: L(schoolL, ["#ffd894", "#ffc070", "#9fc4ff", "#6a9cf0", "#4a78e0"], SK, 1.12, [schoolL.fog, 60, 400], 118, 46, [0.14, 0.08, 0.06]),
  violet: L(violetL, ["#ffa860", "#ff6f8c", "#b850c8", "#5c38b8", "#2a2080"], SK, 1.18, [violetL.fog, 30, 260], 124, 36, [0.1, 0.05, 0.14]),
};
