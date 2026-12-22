// OWNER: agent a (sets + looks). The per-look light rigs. Every look is RICH + saturated with a clear dark / light pattern (G3). The key light = a WORLD bearing (sunAz: deg toward the
// light, 90 = from the lens side (+z), 180 = from the screen-left) + an elevation; it never swings (the visible SUN DISC is sets_sky's: story sunDeg).
//   pink    the ice world in low pink winter sun: rose light on the snow, violet-blue shade, deep turquoise water.
//   shade   the big cloud stands in front of the sun (230): the same place, cooler and quieter, never grey.
//   gold    the cloud is off: honey light, rose edges (236-349, 590-605).
//   brain   the control room: plum + coral + gold, warm lamp light.   hot = the sea of cuteness glows magenta.   calm = blue-green after the grumpy puff.
//   aurora  the ice field at night: deep blue and violet, green-magenta sky light; faces stay warm.
import * as THREE from "three";
import { LIGHTS, LightPreset } from "../bridge/lights";
import { Look } from "./story";
type C3 = [number, number, number];
export type LookDef = { light: LightPreset; sky: { c: string[]; e: number[] }; fog: [string, number, number]; sat: number; bounce: C3; sunAz: number; sunEl: number; near: number; shadowMin: number; cardGain: number };
/** unit vector TOWARD the key light */
export const keyDir = (L: { sunAz: number; sunEl: number }) => { const b = THREE.MathUtils.degToRad(L.sunAz), e = THREE.MathUtils.degToRad(L.sunEl); return new THREE.Vector3(Math.cos(b) * Math.cos(e), Math.sin(e), Math.sin(b) * Math.cos(e)); };
const mk = (o: Partial<LightPreset>): LightPreset => ({ ...LIGHTS.golden, term: 0.1, lambert: 0.35, sideK: 0.9, charGrad: 0.05, actorShadow: true, bias: -0.0005, normalBias: 0.025, ...o });
const pinkL = mk({ lit: [1.5, 1.22, 1.2], shade: [0.5, 0.52, 0.92], lift: [0.05, 0.03, 0.09], charTint: [1.03, 0.99, 0.98], sideTint: [0.92, 0.9, 1.08], charShade: 0.92, sunCol: "#ffc4b4", sunI: 2.9, sky: "#a89cf4", ground: "#5aa8d8", hemiI: 0.85, fog: "#ffc0d4" });
const shadeL = mk({ ...pinkL, lit: [1.02, 1.04, 1.24], shade: [0.46, 0.52, 0.86], charTint: [0.96, 0.96, 1.02], sunCol: "#dfe0ff", sunI: 1.7, fog: "#c4c4ee" });
const goldL = mk({ ...pinkL, lit: [1.62, 1.28, 0.94], shade: [0.56, 0.5, 0.86], charTint: [1.05, 1.0, 0.94], sunCol: "#ffcf8a", sunI: 3.1, fog: "#ffd0a8" });
const brainL = mk({ lit: [1.4, 1.2, 1.12], shade: [0.56, 0.42, 0.78], lift: [0.07, 0.03, 0.07], charTint: [1.03, 0.98, 0.96], sideTint: [0.96, 0.9, 1.02], charShade: 0.92, sunCol: "#ffd6a0", sunI: 2.4, sky: "#ffc4d8", ground: "#a83a78", hemiI: 1.05, fog: "#7a2a74" });
const hotL = mk({ ...brainL, lit: [1.6, 1.06, 1.16], shade: [0.72, 0.36, 0.7], charTint: [1.05, 0.95, 0.97], sunCol: "#ffb0c0", sunI: 2.7, sky: "#ff9ac0", fog: "#b83a80" });
const calmL = mk({ ...brainL, lit: [0.86, 1.36, 1.42], shade: [0.3, 0.52, 0.86], charTint: [0.98, 1.01, 1.0], sideTint: [0.88, 0.98, 1.06], sunCol: "#c4fff0", sunI: 2.1, sky: "#9af4e4", ground: "#3a6aa0", hemiI: 1.0, fog: "#2a5a86" });
const auroraL = mk({ lit: [1.06, 1.24, 1.32], shade: [0.36, 0.4, 0.84], lift: [0.04, 0.05, 0.12], charTint: [0.99, 1.0, 1.02], sideTint: [0.84, 0.96, 1.12], charShade: 0.94, sunCol: "#c8f4ff", sunI: 2.2, sky: "#6ad0e0", ground: "#5a58c8", hemiI: 0.95, fog: "#3a4aa8" });
const L = (light: LightPreset, c: string[], e: number[], sat: number, fog: [string, number, number], sunAz: number, sunEl: number, bounce: C3): LookDef => ({ light, sky: { c, e }, fog, sat, bounce, sunAz, sunEl, near: 0.05, shadowMin: 6, cardGain: 1.03 });
const SK = [0, 7, 15, 26, 46];
export const LOOKS: Record<Look, LookDef> = {
  pink: L(pinkL, ["#ffe49a", "#ffc09a", "#ff9cb4", "#cc94f2", "#7a8cf6"], SK, 1.14, [pinkL.fog, 40, 300], 126, 32, [0.12, 0.08, 0.12]),
  shade: L(shadeL, ["#f6d0dc", "#e0b4dc", "#b49ce4", "#8a92e8", "#5a7ad8"], SK, 1.0, [shadeL.fog, 40, 300], 126, 32, [0.08, 0.08, 0.14]),
  gold: L(goldL, ["#ffe88a", "#ffc868", "#ffa088", "#e08cc8", "#6a86f0"], SK, 1.16, [goldL.fog, 40, 300], 126, 32, [0.16, 0.1, 0.05]),
  brain: L(brainL, ["#ffd0a0", "#ff9aa0", "#e070b0", "#a050c0", "#7038a8"], SK, 1.12, [brainL.fog, 60, 400], 118, 48, [0.14, 0.06, 0.08]),
  hot: L(hotL, ["#ffe0a0", "#ff9a90", "#ff6aa8", "#d048b0", "#9038b0"], SK, 1.18, [hotL.fog, 60, 400], 118, 48, [0.18, 0.05, 0.1]),
  calm: L(calmL, ["#d0fff0", "#8aece0", "#5ac8e0", "#4a90d8", "#3a60c0"], SK, 0.98, [calmL.fog, 60, 400], 118, 48, [0.06, 0.12, 0.12]),
  aurora: L(auroraL, ["#4a86d8", "#3a5cc8", "#3a3cb0", "#2c2890", "#1c1a6c"], SK, 1.16, [auroraL.fog, 30, 260], 118, 40, [0.05, 0.1, 0.14]),
};
