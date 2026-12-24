// OWNER: lead. The per-look light rigs (rich + saturated, a clear dark / light pattern). The key light = a WORLD bearing (sunAz: deg toward the light, 90 = from + z, 0 = from + x) + an elevation.
//   day = the low morning sun from the left over the clouds (cream, coral, mint); night = the sun behind its lid: deep blue and violet, the fields of the waffles are warm lamps; pale = the world without its meaning; hall / ctrl = the brain. sign = the light on painted signs; cl = the clouds (light, middle, shade); inkFog = where far lines melt into the haze (m).
import * as THREE from "three";
import { LIGHTS, LightPreset } from "../bridge/lights";
import { Look } from "./story";
type C3 = [number, number, number];
export type LookDef = { light: LightPreset; sky: { c: string[]; e: number[] }; fog: [string, number, number]; sat: number; bounce: C3; sunAz: number; sunEl: number; near: number; shadowMin: number; cardGain: number; pano: string[]; cl: [string, string, string]; sign: C3; inkFog: [number, number] };
/** unit vector TOWARD the key light */
export const keyDir = (L: { sunAz: number; sunEl: number }) => { const b = THREE.MathUtils.degToRad(L.sunAz), e = THREE.MathUtils.degToRad(L.sunEl); return new THREE.Vector3(Math.cos(b) * Math.cos(e), Math.sin(e), Math.sin(b) * Math.cos(e)); };
const mk = (o: Partial<LightPreset>): LightPreset => ({ ...LIGHTS.golden, term: 0.08, lambert: 0.12, sideK: 0.92, charGrad: 0.05, actorShadow: true, bias: -0.0005, normalBias: 0.025, ...o });
const dayL = mk({ lit: [1.42, 1.2, 0.92], shade: [0.88, 0.68, 0.64], lift: [0.04, 0.02, 0.08], charTint: [1.05, 0.99, 0.93], sideTint: [0.97, 0.93, 1.0], charShade: 0.95, sunCol: "#ffd490", sunI: 3, sky: "#fff0d8", ground: "#ff9a7a", hemiI: 1, fog: "#ffc8a0" });
const nightL = mk({ lit: [0.42, 0.5, 1.16], shade: [0.24, 0.22, 0.74], lift: [0.03, 0.03, 0.15], charTint: [0.95, 0.96, 1.05], sideTint: [0.9, 0.92, 1.1], charShade: 0.94, sunCol: "#9ab0ff", sunI: 2.4, sky: "#7a8aff", ground: "#8a5ad8", hemiI: 0.9, fog: "#3a2a98" });
const paleL = mk({ lit: [0.92, 0.98, 1.16], shade: [0.52, 0.54, 0.86], lift: [0.05, 0.05, 0.1], charTint: [0.98, 0.99, 1.02], sideTint: [0.94, 0.96, 1.05], charShade: 0.95, sunCol: "#e8eeff", sunI: 2.5, sky: "#dce6ff", ground: "#b8b8e0", hemiI: 1, fog: "#c4cdea" });
const hallL = mk({ lit: [1.3, 1.16, 1.0], shade: [0.5, 0.46, 0.78], lift: [0.04, 0.04, 0.09], charTint: [1.03, 1.0, 0.98], sideTint: [0.95, 0.95, 1.04], charShade: 0.95, lambert: 0.25, sunCol: "#fff0d0", sunI: 2.8, sky: "#c0f0f0", ground: "#ff9a80", hemiI: 1, fog: "#14607a" });
const L = (light: LightPreset, c: string[], e: number[], sat: number, fog: [string, number, number], sunAz: number, sunEl: number, bounce: C3, cl: [string, string, string], sign: C3, inkFog: [number, number]): LookDef => ({ light, sky: { c, e }, fog, sat, bounce, sunAz, sunEl, near: 0.05, shadowMin: 11, cardGain: 1.03, pano: [], cl, sign, inkFog });
const flat = (c: string) => [c, c, c, c, c], W3: [string, string, string] = ["#fff", "#fff", "#fff"];
export const LOOKS: Record<Look, LookDef> = {
  day: L(dayL, ["#ff9f86", "#ffc094", "#ffeab0", "#b4f0d6", "#5cd6cc"], [-8, 3, 12, 25, 48], 1.18, ["#ffc49a", 60, 320], 150, 19, [0.13, 0.08, 0.06], ["#fff6e0", "#ffcdb0", "#f08f9a"], [1, 1, 0.98], [16, 60]),
  night: L(nightL, ["#7a4ad8", "#5a3cd0", "#3c2cb4", "#241c86", "#14105c"], [-8, 4, 12, 24, 46], 1.14, ["#4a34b8", 50, 280], 150, 26, [0.08, 0.05, 0.12], ["#a894ff", "#6a54e0", "#34249a"], [0.74, 0.76, 1.0], [16, 60]),
  pale: L(paleL, ["#d4d8ee", "#c4cce8", "#b0bade", "#98a6d2", "#7f90c4"], [-8, 4, 12, 24, 46], 1.0, ["#c4cce6", 50, 280], 150, 30, [0.08, 0.08, 0.1], ["#f4f6ff", "#c8d0ea", "#8e9aca"], [0.96, 0.98, 1.05], [16, 60]),
  fall: L(paleL, ["#6a78d8", "#6a78d8", "#6a78d8", "#6a78d8", "#6a78d8"], [-8, 4, 12, 24, 46], 1.12, ["#2836a4", 12, 92], 150, 40, [0.08, 0.08, 0.1], ["#dfe2ff", "#7f8cea", "#3b46b4"], [1.05, 1.02, 0.98], [16, 60]),
  hall: L(hallL, flat("#0f5a70"), [-8, 4, 11, 20, 40], 1.16, ["#0f5a70", 60, 300], 122, 48, [0.09, 0.07, 0.08], W3, [1, 1, 1], [1e4, 2e4]),
  ctrl: L(hallL, flat("#0f5a70"), [-8, 4, 11, 20, 40], 1.16, ["#0f5a70", 60, 300], 118, 46, [0.09, 0.07, 0.08], W3, [1, 1, 1], [1e4, 2e4]),
};
