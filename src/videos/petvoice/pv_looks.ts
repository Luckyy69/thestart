// OWNER: lead. The per-look light rigs (rich + saturated, a clear dark / light pattern). The key light = a WORLD bearing (sunAz: deg toward the light, 90 = from the lens side (+z), 0 = from the screen-right) + an elevation.
//   storm  the feared king: cold violet, a hard pale key.   pastel  candy.   gold  the low sun after the clouds part.   yard  a bright morning court.   brain  the coral sorting office.   dusk  the enemy is here: raspberry and ink.
import * as THREE from "three";
import { LIGHTS, LightPreset } from "../bridge/lights";
import { Look } from "./story";
type C3 = [number, number, number];
export type LookDef = { light: LightPreset; sky: { c: string[]; e: number[] }; fog: [string, number, number]; sat: number; bounce: C3; sunAz: number; sunEl: number; near: number; shadowMin: number; cardGain: number };
/** unit vector TOWARD the key light */
export const keyDir = (L: { sunAz: number; sunEl: number }) => { const b = THREE.MathUtils.degToRad(L.sunAz), e = THREE.MathUtils.degToRad(L.sunEl); return new THREE.Vector3(Math.cos(b) * Math.cos(e), Math.sin(e), Math.sin(b) * Math.cos(e)); };
const mk = (o: Partial<LightPreset>): LightPreset => ({ ...LIGHTS.golden, term: 0.1, lambert: 0.35, sideK: 0.9, charGrad: 0.05, actorShadow: true, bias: -0.0005, normalBias: 0.025, ...o });
const stormL = mk({ lit: [1.16, 1.2, 1.62], shade: [0.34, 0.36, 0.86], lift: [0.03, 0.03, 0.09], charTint: [0.97, 0.98, 1.06], sideTint: [0.84, 0.88, 1.12], charShade: 0.92, sunCol: "#c8d4ff", sunI: 2.6, sky: "#7a88e8", ground: "#5a4a98", hemiI: 0.85, fog: "#3a3f7c" });
const pastelL = mk({ lit: [1.3, 1.16, 1.14], shade: [0.72, 0.6, 0.98], lift: [0.07, 0.05, 0.08], charTint: [1.04, 1.0, 1.0], sideTint: [0.98, 0.93, 1.04], charShade: 0.95, sunCol: "#fff0d8", sunI: 2.8, sky: "#ffd8f0", ground: "#ffc0c8", hemiI: 1.0, fog: "#ffd4ea" });
const goldL = mk({ lit: [1.62, 1.22, 0.86], shade: [0.42, 0.36, 0.88], lift: [0.05, 0.03, 0.09], charTint: [1.06, 0.99, 0.92], sideTint: [0.98, 0.88, 1.0], charShade: 0.92, sunCol: "#ffd890", sunI: 2.9, sky: "#a8a4ff", ground: "#ffa072", hemiI: 1.0, fog: "#ffb884" });
const yardL = mk({ lit: [1.4, 1.26, 1.06], shade: [0.6, 0.58, 0.98], lift: [0.05, 0.05, 0.08], charTint: [1.04, 1.0, 0.97], sideTint: [0.95, 0.94, 1.04], charShade: 0.94, sunCol: "#ffedc0", sunI: 2.9, sky: "#c8e8ff", ground: "#ffcfa0", hemiI: 1.0, fog: "#d8ecff" });
const brainL = mk({ lit: [1.32, 1.14, 1.0], shade: [0.62, 0.42, 0.72], lift: [0.05, 0.03, 0.06], charTint: [1.03, 1.0, 0.98], sideTint: [0.96, 0.9, 1.02], charShade: 0.94, sunCol: "#ffe8c0", sunI: 2.7, sky: "#ffd0c0", ground: "#d8608a", hemiI: 0.95, fog: "#c85a6a" });
const duskL = mk({ ...stormL, lit: [1.4, 0.96, 1.26], shade: [0.42, 0.24, 0.72], charTint: [1.03, 0.96, 1.02], sideTint: [0.98, 0.82, 1.08], sunCol: "#ffb0b8", sky: "#a868d8", ground: "#a04a80", fog: "#6a3478" });
const L = (light: LightPreset, c: string[], e: number[], sat: number, fog: [string, number, number], sunAz: number, sunEl: number, bounce: C3): LookDef => ({ light, sky: { c, e }, fog, sat, bounce, sunAz, sunEl, near: 0.05, shadowMin: 6, cardGain: 1.03 });
const flat = (c: string) => [c, c, c, c, c], E = [0, 8, 19, 32, 50];
export const LOOKS: Record<Look, LookDef> = {
  storm: L(stormL, ["#6a72c0", "#474e98", "#363c80", "#282c66", "#1c1e4c"], [0, 5, 14, 26, 44], 1.18, ["#3a3f7c", 12, 160], 128, 50, [0.05, 0.05, 0.14]),
  pastel: L(pastelL, ["#fff4cf", "#ffdcea", "#d8c8ff", "#a8d4ff", "#7fc0ff"], [0, 6, 16, 30, 46], 1.14, ["#ffd8ea", 16, 220], 118, 48, [0.1, 0.07, 0.1]),
  gold: L(goldL, ["#ffe08a", "#ffb46a", "#f58a90", "#9a74d8", "#4f5cc8"], [0, 5, 13, 24, 40], 1.2, ["#ffc08c", 12, 170], 150, 24, [0.15, 0.08, 0.05]),
  yard: L(yardL, ["#d8f4ff", "#a8e0ff", "#6cc0ff", "#3f9cf4", "#2a7fe0"], [0, 5, 14, 26, 44], 1.18, ["#d0ecff", 14, 200], 58, 46, [0.1, 0.09, 0.07]),
  brain: L(brainL, flat("#b84a62"), E, 1.16, [brainL.fog, 12, 80], 122, 50, [0.12, 0.05, 0.08]),
  dusk: L(duskL, ["#ff8a8a", "#d8588c", "#8a3a94", "#4a2a7c", "#28205c"], [0, 5, 14, 26, 44], 1.2, ["#6a3478", 12, 160], 140, 40, [0.12, 0.03, 0.1]),
};
