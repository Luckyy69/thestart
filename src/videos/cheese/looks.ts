// OWNER: agent a (sets + looks). The per-look light rigs. Every look is RICH + saturated with a clear dark / light pattern (G3). The key light = a WORLD bearing (sunAz: deg toward the light, 90 = from the
// lens side (+z), 180 = from the screen-left) + an elevation; it never swings (the visible SUN DISC is sets_sky's: story sunDeg).
//   gold  the alpine valley in low warm sun: honey key, violet-blue shade, peach -> blue sky.
//   dusk  THE TURN (205-246): the fog bank stands before the sun: blue-violet, faces stay skin.
//   mist  PURE NOISE (518-601) + the start of the break: pale lilac fog, soft light, never grey mud.
//   cave  the crystal cave: violet + teal from below, an amber key on the people.
import * as THREE from "three";
import { LIGHTS, LightPreset } from "../bridge/lights";
import { Look } from "./story";
type C3 = [number, number, number];
export type LookDef = { light: LightPreset; sky: { c: string[]; e: number[] }; fog: [string, number, number]; sat: number; bounce: C3; sunAz: number; sunEl: number; near: number; shadowMin: number; cardGain: number };
/** unit vector TOWARD the key light */
export const keyDir = (L: { sunAz: number; sunEl: number }) => { const b = THREE.MathUtils.degToRad(L.sunAz), e = THREE.MathUtils.degToRad(L.sunEl); return new THREE.Vector3(Math.cos(b) * Math.cos(e), Math.sin(e), Math.sin(b) * Math.cos(e)); };
const mk = (o: Partial<LightPreset>): LightPreset => ({ ...LIGHTS.golden, term: 0.1, lambert: 0.35, sideK: 0.9, charGrad: 0.05, actorShadow: true, bias: -0.0005, normalBias: 0.025, ...o });
const goldL = mk({ lit: [1.52, 1.3, 0.98], shade: [0.52, 0.5, 0.86], lift: [0.04, 0.03, 0.08], charTint: [1.04, 0.99, 0.94], sideTint: [0.92, 0.9, 1.06], charShade: 0.92, sunCol: "#ffcf82", sunI: 3.2, sky: "#8fb0f4", ground: "#7a9a4a", hemiI: 0.85, fog: "#ffd0ac" });
const duskL = mk({ ...goldL, lit: [0.86, 0.78, 1.24], shade: [0.42, 0.38, 0.86], lift: [0.04, 0.03, 0.1], charTint: [0.95, 0.92, 1.06], sideTint: [0.86, 0.86, 1.12], sunCol: "#b8b4ff", sunI: 2.0, fog: "#9a90e0" });
const mistL = mk({ ...goldL, lit: [1.12, 1.08, 1.3], shade: [0.6, 0.58, 0.92], lift: [0.05, 0.05, 0.1], charTint: [0.99, 0.97, 1.02], sideTint: [0.92, 0.92, 1.08], sunCol: "#ecebff", sunI: 2.3, fog: "#cbc0f2" });
const caveL = mk({ lit: [1.4, 1.14, 1.16], shade: [0.42, 0.42, 0.98], lift: [0.05, 0.05, 0.14], charTint: [1.0, 0.95, 1.0], sideTint: [0.82, 0.88, 1.16], charShade: 0.92, sunCol: "#ffd2a0", sunI: 2.5, sky: "#8a6af0", ground: "#1aa8b8", hemiI: 1.0, fog: "#3a2a9a" });
const L = (light: LightPreset, c: string[], e: number[], sat: number, fog: [string, number, number], sunAz: number, sunEl: number, bounce: C3): LookDef => ({ light, sky: { c, e }, fog, sat, bounce, sunAz, sunEl, near: 0.05, shadowMin: 6, cardGain: 1.03 });
const SG = [0, 9, 20, 34, 54];
export const LOOKS: Record<Look, LookDef> = {
  gold: L(goldL, ["#ffd98c", "#ffb07a", "#f694b0", "#8f97f4", "#2f6be6"], [0, 8, 19, 32, 50], 1.16, [goldL.fog, 60, 700], 152, 26, [0.1, 0.12, 0.04]),
  dusk: L(duskL, ["#d9a0ea", "#a07cea", "#7464e0", "#504ec8", "#33309c"], SG, 1.05, [duskL.fog, 14, 190], 152, 26, [0.05, 0.05, 0.14]),
  mist: L(mistL, ["#ffdcd2", "#f0c8ec", "#bfaaf4", "#8f8cec", "#625fdc"], SG, 0.98, [mistL.fog, 14, 170], 152, 26, [0.08, 0.08, 0.14]),
  cave: L(caveL, ["#1a7aa6", "#3b2fa6", "#4a2ab0", "#3a1f92", "#1f1266"], [-20, 0, 18, 40, 70], 1.18, [caveL.fog, 14, 60], 122, 42, [0.05, 0.08, 0.16]),
};
