// OWNER: agent a (sets + looks). The per-look light rigs. Every look is RICH + saturated with a clear dark / light pattern (G3): warm reds and golds against deep teal-violet shade.
//   gold   the enchanted autumn forest in low golden light, warm rose haze between the trunks.
//   sun    the same, clearer + brighter, blue sky above the crowns.
//   cloud  the sleepy cloud is in front of the sun: blue-violet light + mist; the leaves stay red.
//   glow   the reveal: deep violet-teal light so that the trail, the ponds and the flower bed can shine.
import * as THREE from "three";
import { LIGHTS, LightPreset } from "../bridge/lights";
import { Look } from "./story";
type C3 = [number, number, number];
export type LookDef = { light: LightPreset; sky: { c: string[]; e: number[] }; fog: [string, number, number]; sat: number; bounce: C3; sunAz: number; sunEl: number; near: number; shadowMin: number; cardGain: number };
/** unit vector TOWARD the key light (sunAz: deg, 90 = from +z, 180 = from -x) */
export const keyDir = (L: { sunAz: number; sunEl: number }) => { const b = THREE.MathUtils.degToRad(L.sunAz), e = THREE.MathUtils.degToRad(L.sunEl); return new THREE.Vector3(Math.cos(b) * Math.cos(e), Math.sin(e), Math.sin(b) * Math.cos(e)); };
const mk = (o: Partial<LightPreset>): LightPreset => ({ ...LIGHTS.golden, term: 0.1, lambert: 0.35, sideK: 0.9, charGrad: 0.05, actorShadow: true, bias: -0.0005, normalBias: 0.025, ...o });
const goldL = mk({ lit: [1.6, 1.36, 0.98], shade: [0.36, 0.44, 0.74], lift: [0.012, 0.035, 0.075], charTint: [1.04, 0.99, 0.94], sideTint: [0.92, 0.9, 1.06], charShade: 0.92, sunCol: "#ffc878", sunI: 3.2, sky: "#7f9cf0", ground: "#a8506a", hemiI: 0.85, fog: "#c884b4" });
const sunL = mk({ ...goldL, lit: [1.66, 1.46, 1.08], shade: [0.38, 0.48, 0.8], sunCol: "#ffdf9a", sunI: 3.5, fog: "#d6a8d0" });
const cloudL = mk({ ...goldL, lit: [0.98, 0.9, 1.3], shade: [0.36, 0.38, 0.8], lift: [0.015, 0.03, 0.1], charTint: [0.96, 0.95, 1.04], sideTint: [0.86, 0.86, 1.12], sunCol: "#c8c4ff", sunI: 2.0, sky: "#9aa0ff", ground: "#5a4a9a", hemiI: 0.95, fog: "#a496ec" });
const glowL = mk({ ...cloudL, lit: [1.16, 1.0, 1.02], shade: [0.42, 0.38, 0.8], lift: [0.03, 0.02, 0.08], sunCol: "#b8a8ff", sunI: 1.7, hemiI: 0.8, fog: "#6a5ab8" });
const L = (light: LightPreset, c: string[], e: number[], sat: number, fog: [string, number, number], sunAz: number, sunEl: number, bounce: C3): LookDef => ({ light, sky: { c, e }, fog, sat, bounce, sunAz, sunEl, near: 0.05, shadowMin: 6, cardGain: 1.03 });
const SK = [0, 8, 18, 32, 54];
export const LOOKS: Record<Look, LookDef> = {
  gold: L(goldL, ["#ffe08a", "#ffc48c", "#ffacb0", "#c0b4e2", "#4aa4dc"], SK, 1.16, [goldL.fog, 11, 78], 128, 40, [0.16, 0.08, 0.05]),
  sun: L(sunL, ["#ffe48a", "#ffd2a0", "#b4e8f0", "#6cccf0", "#3aa4e8"], SK, 1.16, [sunL.fog, 20, 130], 128, 42, [0.16, 0.1, 0.05]),
  cloud: L(cloudL, ["#c8b8ff", "#a89af0", "#8a84e0", "#6a68cc", "#4a4cb0"], SK, 1.14, [cloudL.fog, 6, 85], 128, 46, [0.06, 0.05, 0.14]),
  glow: L(glowL, ["#a890f0", "#8a78e0", "#6a60c8", "#4a48a8", "#343890"], SK, 1.2, [glowL.fog, 200, 900], 128, 46, [0.05, 0.03, 0.14]),
};
