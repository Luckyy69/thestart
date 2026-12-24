// OWNER: lead. The per-look light rigs. The key light = a WORLD bearing (sunAz: deg toward the light, 90 = from + z, 0 = from + x, 180 = from - x) + an elevation.
//   gold = the low sun over the bay, from the left: white walls burn, long blue shadows run to the right.   sunset = the same sun straight in the picture: everything against the light.   dusk = deep blue, the lanterns are the light.
//   sleep / awake = the theatre in the head, dark / flooded by the glow.   lab = white, mint, coral.   void = nothing at all.
import * as THREE from "three";
import { LIGHTS, LightPreset } from "../bridge/lights";
import { Look } from "./story";
type C3 = [number, number, number];
/** sea = [near, far, light], seaK = how strong the path of light lies on it */
export type LookDef = { light: LightPreset; sky: { c: string[]; e: number[] }; fog: [string, number, number]; sat: number; bounce: C3; sunAz: number; sunEl: number; near: number; shadowMin: number; cardGain: number; pano: string[]; sea: string[]; seaK: number; tint: C3 };
/** unit vector TOWARD the key light */
export const keyDir = (L: { sunAz: number; sunEl: number }) => { const b = THREE.MathUtils.degToRad(L.sunAz), e = THREE.MathUtils.degToRad(L.sunEl); return new THREE.Vector3(Math.cos(b) * Math.cos(e), Math.sin(e), Math.sin(b) * Math.cos(e)); };
const mk = (o: Partial<LightPreset>): LightPreset => ({ ...LIGHTS.golden, term: 0.08, lambert: 0.12, sideK: 0.92, charGrad: 0.05, actorShadow: true, bias: -0.0005, normalBias: 0.025, ...o });
const goldL = mk({ lit: [1.56, 1.24, 0.86], shade: [0.5, 0.54, 0.92], lift: [0.03, 0.03, 0.1], charTint: [1.06, 0.99, 0.9], sideTint: [0.94, 0.92, 1.02], charShade: 0.95, sunCol: "#ffd080", sunI: 3, sky: "#ffe0c0", ground: "#ffa070", hemiI: 1, fog: "#ffd0a0" });
const sunsetL = mk({ lit: [1.7, 1.0, 0.62], shade: [0.56, 0.4, 0.82], lift: [0.06, 0.02, 0.1], charTint: [1.05, 0.93, 0.92], sideTint: [0.96, 0.88, 1.0], charShade: 0.94, sunCol: "#ffb060", sunI: 3, sky: "#ffc0a0", ground: "#ff8a6a", hemiI: 1, fog: "#ff9a6a" });
const duskL = mk({ lit: [0.58, 0.64, 1.16], shade: [0.34, 0.38, 0.9], lift: [0.03, 0.05, 0.18], charTint: [0.97, 0.96, 1.05], sideTint: [0.92, 0.93, 1.08], charShade: 0.95, sunCol: "#b0c4ff", sunI: 2.4, sky: "#8aa0ff", ground: "#6a7ad0", hemiI: 0.9, fog: "#4a58b8" });
const sleepL = mk({ lit: [0.42, 0.36, 0.92], shade: [0.24, 0.2, 0.66], lift: [0.02, 0.015, 0.1], lambert: 0.3, sunCol: "#a090ff", sunI: 2.4, sky: "#8070ff", ground: "#5040b0", hemiI: 1, fog: "#1c1050" });
const awakeL = mk({ lit: [1.42, 1.22, 0.98], shade: [0.66, 0.5, 0.92], lift: [0.05, 0.03, 0.09], lambert: 0.3, sunCol: "#ffe8c0", sunI: 2.8, sky: "#ffd8e8", ground: "#ff9a90", hemiI: 1, fog: "#ff9a6a" });
const labL = mk({ lit: [1.3, 1.29, 1.22], shade: [0.66, 0.74, 0.98], lift: [0.05, 0.05, 0.08], charTint: [1.02, 1.0, 0.98], sideTint: [0.95, 0.97, 1.03], charShade: 0.95, lambert: 0.3, sunCol: "#fff8e8", sunI: 2.9, sky: "#e8fff6", ground: "#ffe0d8", hemiI: 1, fog: "#e8fff8" });
const voidL = mk({ lit: [1.26, 1.26, 1.26], shade: [0.72, 0.76, 1.02], lift: [0.06, 0.06, 0.1], charTint: [1.0, 1.0, 1.02], sideTint: [0.95, 0.96, 1.04], charShade: 0.95, lambert: 0.3, sunCol: "#ffffff", sunI: 2.8, sky: "#ffffff", ground: "#f0f4ff", hemiI: 1, fog: "#ffffff" });
const L = (light: LightPreset, c: string[], sat: number, fog: [string, number, number], sunAz: number, sunEl: number, bounce: C3, sea: string[], seaK: number, tint: C3, e = E): LookDef => ({ light, sky: { c, e }, fog, sat, bounce, sunAz, sunEl, near: 0.05, shadowMin: 9, cardGain: 1.03, pano: [], sea, seaK, tint });
const E = [-8, 2.5, 9, 18, 34], flat = (c: string) => [c, c, c, c, c], none = ["#000000", "#000000", "#000000"];
export const LOOKS: Record<Look, LookDef> = {
  gold: L(goldL, ["#ffe6a0", "#ffd67e", "#ffb07a", "#7fd0d8", "#2fa6cc"], 1.16, ["#ffd9a4", 30, 420], 166, 19, [0.12, 0.09, 0.08], ["#12a0b4", "#5ed0cc", "#ffe08a"], 0.8, [1, 0.97, 0.93]),
  sunset: L(sunsetL, ["#ffd86a", "#ffb04e", "#ff7a5a", "#d85a92", "#5a4ab0"], 1.18, ["#ff9e68", 30, 420], 234, 13, [0.16, 0.09, 0.1], ["#1a7aa8", "#f0986a", "#ffe07a"], 1.1, [1, 0.92, 0.9]),
  dusk: L(duskL, ["#8a7ae0", "#5a66d8", "#3848b8", "#242e8c", "#141a5c"], 1.12, ["#3c46b4", 22, 380], 150, 34, [0.07, 0.06, 0.12], ["#1c3a9a", "#4a5cd0", "#a8b4ff"], 0.22, [0.74, 0.78, 1.0]),
  sleep: L(sleepL, flat("#1a0f4c"), 1.15, ["#1a0f4c", 30, 90], 110, 52, [0.05, 0.03, 0.09], none, 0, [0.5, 0.46, 0.9]),
  awake: L(awakeL, flat("#ffb45a"), 1.15, ["#ffb45a", 30, 90], 110, 52, [0.1, 0.07, 0.08], none, 0, [1, 0.96, 0.95]),
  lab: L(labL, flat("#eafff8"), 1.14, ["#eafff8", 40, 200], 128, 50, [0.08, 0.08, 0.09], none, 0, [1, 1, 1]),
  void: L(voidL, ["#e4eaff", "#f4f7ff", "#ffffff", "#ffffff", "#f2f6ff"], 1.12, ["#f4f7ff", 16, 70], 150, 44, [0.09, 0.09, 0.1], ["#f4f7ff", "#f4f7ff", "#f4f7ff"], 0, [1, 1, 1]),
  mist: L(voidL, ["#e4eaff", "#f4f7ff", "#ffffff", "#ffffff", "#f2f6ff"], 1.12, ["#f4f7ff", 0.6, 4.4], 150, 44, [0.09, 0.09, 0.1], ["#f4f7ff", "#f4f7ff", "#f4f7ff"], 0, [1, 1, 1]),
};
