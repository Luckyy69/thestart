// OWNER: agent a (sets + looks). The per-look light rigs. A NIGHT CITY that is never gloomy: every look is RICH + saturated, faces bright, a clear dark / light pattern (G3).
//   neon    the rainy-clean neon night: warm key from the windows, violet-blue shade, a deep blue -> magenta -> amber horizon.
//   moon    the clouds open (217): silver-blue key, cobalt shade; skin stays skin.
//   cine    the drive-in: the cool-bright glow of the screen on the faces, plum shade, a starry indigo sky.
//   warm    the perfect park: honey key, rose-violet shade: the most beautiful picture.
import * as THREE from "three";
import { LIGHTS, LightPreset } from "../bridge/lights";
import { Look } from "./story";
type C3 = [number, number, number];
export type LookDef = { light: LightPreset; sky: { c: string[]; e: number[] }; fog: [string, number, number]; sat: number; bounce: C3; sunAz: number; sunEl: number; near: number; shadowMin: number; cardGain: number };
/** unit vector TOWARD the key light (world bearing: deg, atan2(z, x); 90 = from the lens side) */
export const keyDir = (L: { sunAz: number; sunEl: number }) => { const b = THREE.MathUtils.degToRad(L.sunAz), e = THREE.MathUtils.degToRad(L.sunEl); return new THREE.Vector3(Math.cos(b) * Math.cos(e), Math.sin(e), Math.sin(b) * Math.cos(e)); };
const mk = (o: Partial<LightPreset>): LightPreset => ({ ...LIGHTS.golden, term: 0.1, lambert: 0.35, sideK: 0.9, charGrad: 0.05, actorShadow: true, bias: -0.0005, normalBias: 0.025, ...o });
const neonL = mk({ lit: [1.42, 1.12, 1.16], shade: [0.62, 0.5, 1.0], lift: [0.06, 0.035, 0.12], charTint: [1.03, 0.97, 0.98], sideTint: [0.9, 0.86, 1.1], charShade: 0.92, sunCol: "#ffd0b0", sunI: 2.8, sky: "#8a7cf0", ground: "#c04a9a", hemiI: 0.95, fog: "#7a4ac8" });
const moonL = mk({ ...neonL, lit: [1.04, 1.2, 1.56], shade: [0.42, 0.5, 1.02], lift: [0.03, 0.045, 0.13], charTint: [0.97, 0.99, 1.05], sideTint: [0.84, 0.9, 1.14], sunCol: "#dfeaff", sunI: 2.6, sky: "#7a9cff", ground: "#3a5ac0", fog: "#4a6ae0" });
const cineL = mk({ ...neonL, lit: [1.3, 1.24, 1.42], shade: [0.52, 0.42, 0.94], lift: [0.05, 0.03, 0.12], charTint: [1.0, 0.99, 1.02], sunCol: "#f4ecff", sunI: 2.7, fog: "#6a48c0" });
const warmL = mk({ ...neonL, lit: [1.46, 1.16, 0.98], shade: [0.58, 0.42, 0.92], lift: [0.07, 0.035, 0.09], charTint: [1.04, 0.98, 0.94], sunCol: "#ffcf90", sunI: 3.1, fog: "#a04ab8" });
const L = (light: LightPreset, c: string[], e: number[], sat: number, fog: [string, number, number], sunAz: number, sunEl: number, bounce: C3): LookDef => ({ light, sky: { c, e }, fog, sat, bounce, sunAz, sunEl, near: 0.05, shadowMin: 6, cardGain: 1.03 });
const SK = [0, 7, 16, 30, 55];
export const LOOKS: Record<Look, LookDef> = {
  neon: L(neonL, ["#ff8a5c", "#f04a94", "#8a34b8", "#3f2aa8", "#1f1f78"], SK, 1.18, [neonL.fog, 14, 130], 122, 44, [0.12, 0.05, 0.12]),
  moon: L(moonL, ["#7ab4ff", "#4f7cf0", "#3354d4", "#2440b0", "#1a2c88"], SK, 1.14, [moonL.fog, 18, 150], 122, 44, [0.05, 0.07, 0.14]),
  cine: L(cineL, ["#ff8a78", "#d04aa0", "#6a38c0", "#34309c", "#1c2070"], SK, 1.18, [cineL.fog, 18, 150], 104, 40, [0.1, 0.07, 0.14]),
  warm: L(warmL, ["#ffb060", "#ff6a80", "#a83cb0", "#4a34b0", "#24287c"], SK, 1.2, [warmL.fog, 16, 140], 122, 44, [0.18, 0.08, 0.08]),
};
