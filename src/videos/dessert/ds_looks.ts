// OWNER: lead. The per-look light rigs (rich + saturated, a clear dark / light pattern). The key light = a WORLD bearing (sunAz: deg toward the light, 90 = from the lens side (+z), 0 = from the screen-right, -90 = from BEHIND the set) + an elevation.
//   night  warm lamps against a moonlit violet night.   gold  the dessert's own golden light from the right.   blaze  the light behind the open doors.   tunnel -> sun  out of the dark: the giant low sun stands BEHIND him, long shadows run over the table to the lens.
//   morning  the same low sun from the right.   dim  the lamps are low.   cinema / lab / ctrl  inside and in the study.   out  the train under the moon.
// pano = the landscape outside [disc, far peaks, their snow, middle peaks, their snow, the near hills, the front band, the disc's halo]
import * as THREE from "three";
import { LIGHTS, LightPreset } from "../bridge/lights";
import { Look } from "./story";
type C3 = [number, number, number];
export type LookDef = { light: LightPreset; sky: { c: string[]; e: number[] }; fog: [string, number, number]; sat: number; bounce: C3; sunAz: number; sunEl: number; near: number; shadowMin: number; cardGain: number; pano: string[] };
/** unit vector TOWARD the key light */
export const keyDir = (L: { sunAz: number; sunEl: number }) => { const b = THREE.MathUtils.degToRad(L.sunAz), e = THREE.MathUtils.degToRad(L.sunEl); return new THREE.Vector3(Math.cos(b) * Math.cos(e), Math.sin(e), Math.sin(b) * Math.cos(e)); };
const mk = (o: Partial<LightPreset>): LightPreset => ({ ...LIGHTS.golden, term: 0.1, lambert: 0.35, sideK: 0.9, charGrad: 0.05, actorShadow: true, bias: -0.0005, normalBias: 0.025, ...o });
const nightL = mk({ lit: [1.44, 1.14, 0.84], shade: [0.42, 0.36, 0.8], lift: [0.04, 0.03, 0.09], charTint: [1.04, 0.98, 0.95], sideTint: [0.95, 0.92, 1.05], charShade: 0.93, sunCol: "#ffd8a0", sunI: 2.8, sky: "#a8a0ff", ground: "#d8805a", hemiI: 0.95, fog: "#2a2a80" });
const goldL = mk({ lit: [1.72, 1.26, 0.72], shade: [0.6, 0.4, 0.6], lift: [0.07, 0.04, 0.05], charTint: [1.07, 0.98, 0.88], sideTint: [1.0, 0.9, 0.94], charShade: 0.95, sunCol: "#ffcf70", sunI: 3, sky: "#ffd8a8", ground: "#ff9a4a", hemiI: 1, fog: "#c86a3a" });
const blazeL = mk({ ...goldL, lit: [1.95, 1.4, 0.74], shade: [0.62, 0.36, 0.52], lift: [0.09, 0.05, 0.05] });
const tunnelL = mk({ ...nightL, lit: [0.7, 0.62, 0.8], shade: [0.24, 0.22, 0.52], charTint: [0.86, 0.86, 1.0], lift: [0.02, 0.02, 0.06] });
const sunL = mk({ ...goldL, lit: [2.25, 1.36, 0.62], shade: [0.54, 0.34, 0.68], lift: [0.07, 0.03, 0.08], charTint: [1.06, 0.95, 0.88], term: 0.06, lambert: 0.12 });
const morningL = mk({ ...goldL, lit: [1.9, 1.34, 0.8], shade: [0.58, 0.44, 0.78], lift: [0.06, 0.04, 0.08], charTint: [1.05, 0.98, 0.92], lambert: 0.2 });
const dimL = mk({ ...nightL, lit: [1.06, 0.86, 0.86], shade: [0.34, 0.32, 0.78], charTint: [0.98, 0.95, 1.0] });
const cinemaL = mk({ lit: [1.36, 1.1, 1.0], shade: [0.46, 0.38, 0.82], lift: [0.05, 0.03, 0.09], charTint: [1.03, 0.98, 0.98], sideTint: [0.95, 0.9, 1.04], charShade: 0.94, sunCol: "#ffe0c0", sunI: 2.8, sky: "#d0b0ff", ground: "#c86a8a", hemiI: 0.95, fog: "#3a1f6a" });
const labL = mk({ lit: [1.42, 1.32, 1.16], shade: [0.58, 0.6, 0.98], lift: [0.05, 0.05, 0.08], charTint: [1.03, 1.0, 0.97], sideTint: [0.95, 0.96, 1.04], charShade: 0.95, sunCol: "#fff0d0", sunI: 3, sky: "#c8f0ff", ground: "#ffd0a0", hemiI: 1, fog: "#a8f0e0" });
const ctrlL = mk({ ...cinemaL, lit: [1.4, 1.24, 1.1], shade: [0.42, 0.44, 0.9], sky: "#a8c8ff" });
const outL = mk({ lit: [1.0, 1.06, 1.36], shade: [0.3, 0.3, 0.84], lift: [0.03, 0.03, 0.12], charTint: [1.05, 0.98, 0.92], charShade: 0.95, sunCol: "#d0dcff", sunI: 2.6, sky: "#7a80f0", ground: "#5a48b8", hemiI: 0.8, fog: "#3a3aa0" });
const L = (light: LightPreset, c: string[], e: number[], sat: number, fog: [string, number, number], sunAz: number, sunEl: number, bounce: C3, pano: string[]): LookDef => ({ light, sky: { c, e }, fog, sat, bounce, sunAz, sunEl, near: 0.05, shadowMin: 6, cardGain: 1.03, pano });
const E = [-8, 2, 9, 18, 34], NS = ["#8a5ad8", "#5a48c8", "#3a38a8", "#28288a", "#1c1c6a"], NP = ["#fff4c8", "#4a4ab8", "#a8b4f8", "#33348f", "#7f8ce8", "#23246c", "#17184e", "#a89aff"];
const SS = ["#ffe27a", "#ffbe52", "#ff8f4e", "#f4607a", "#a848a8"], SP = ["#fff0a0", "#d8587a", "#ffd0a0", "#a83a7a", "#ff9a8a", "#6a2468", "#45164e", "#ffd060"];
const flat = (c: string) => [c, c, c, c, c];
export const LOOKS: Record<Look, LookDef> = {
  night: L(nightL, NS, E, 1.18, ["#2a2a80", 14, 120], 58, 50, [0.09, 0.05, 0.06], NP),
  gold: L(goldL, NS, E, 1.18, ["#6a3a80", 14, 120], 16, 30, [0.2, 0.12, 0.03], NP),
  blaze: L(blazeL, NS, E, 1.18, ["#ffb040", 9, 60], -88, 26, [0.26, 0.14, 0.03], NP),
  tunnel: L(tunnelL, flat("#0e0c2c"), E, 1.1, ["#0e0c2c", 10, 60], -90, 17, [0.03, 0.03, 0.08], NP),
  sun: L(sunL, SS, E, 1.22, ["#ff9a50", 14, 120], -93, 17, [0.2, 0.09, 0.05], SP),
  morning: L(morningL, SS, E, 1.2, ["#ff9a50", 14, 120], -48, 22, [0.24, 0.13, 0.06], SP),
  dim: L(dimL, NS, E, 1.16, ["#2a2a80", 14, 120], 58, 50, [0.05, 0.04, 0.09], NP),
  cinema: L(cinemaL, flat("#3a1f6a"), E, 1.18, ["#3a1f6a", 12, 60], 56, 52, [0.1, 0.05, 0.08], NP),
  lab: L(labL, flat("#a8f0e0"), E, 1.18, ["#a8f0e0", 16, 90], 50, 52, [0.09, 0.08, 0.08], NP),
  ctrl: L(ctrlL, flat("#1f2a7a"), E, 1.18, ["#1f2a7a", 12, 60], 54, 50, [0.08, 0.06, 0.1], NP),
  out: L(outL, NS, [-6, 3, 11, 21, 38], 1.18, ["#3a3aa0", 40, 400], 128, 40, [0.04, 0.04, 0.12], NP),
};
