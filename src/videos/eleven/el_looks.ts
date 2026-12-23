// OWNER: lead. The per-look light rigs (rich + saturated, a clear dark / light pattern). The key light = a WORLD bearing (sunAz: deg toward the light, 90 = from the lens side (+z), 0 = from the screen-right) + an elevation. sea = the painted water [near, middle, far, wave band, glint].
//   day  a clear turquoise noon.   dawn / eve  the ends of the three racing days.   night  all stars.   gold -> pink  the giant sun touches the sea.   ship  noon again, a big cool ship in it.   shadow  its shadow falls on the island.
//   city / office / kitchen  the ordinary day in poster colours.   museum  emerald and gold.   spot  the same hall when only ONE stands in the light.   hall  all lights on.
import * as THREE from "three";
import { LIGHTS, LightPreset } from "../bridge/lights";
import { Look } from "./story";
type C3 = [number, number, number];
export type LookDef = { light: LightPreset; sky: { c: string[]; e: number[] }; fog: [string, number, number]; sat: number; bounce: C3; sunAz: number; sunEl: number; near: number; shadowMin: number; cardGain: number; sea: string[] };
/** unit vector TOWARD the key light */
export const keyDir = (L: { sunAz: number; sunEl: number }) => { const b = THREE.MathUtils.degToRad(L.sunAz), e = THREE.MathUtils.degToRad(L.sunEl); return new THREE.Vector3(Math.cos(b) * Math.cos(e), Math.sin(e), Math.sin(b) * Math.cos(e)); };
const mk = (o: Partial<LightPreset>): LightPreset => ({ ...LIGHTS.golden, term: 0.1, lambert: 0.35, sideK: 0.9, charGrad: 0.05, actorShadow: true, bias: -0.0005, normalBias: 0.025, ...o });
const dayL = mk({ lit: [1.52, 1.36, 1.1], shade: [0.46, 0.56, 0.98], lift: [0.03, 0.05, 0.09], charTint: [1.03, 1.0, 0.97], sideTint: [0.93, 0.96, 1.05], charShade: 0.94, sunCol: "#fff0c8", sunI: 3, sky: "#bfeaff", ground: "#ffcf9a", hemiI: 1.0, fog: "#a8ecf0" });
const dawnL = mk({ ...dayL, lit: [1.5, 1.14, 0.94], shade: [0.5, 0.48, 0.94], charTint: [1.05, 0.97, 0.94], sunCol: "#ffd0a0" });
const eveL = mk({ ...dayL, lit: [1.6, 1.1, 0.74], shade: [0.48, 0.4, 0.9], charTint: [1.06, 0.96, 0.9], sunCol: "#ffc080" });
const nightL = mk({ lit: [0.8, 0.98, 1.4], shade: [0.26, 0.3, 0.86], lift: [0.03, 0.04, 0.12], charTint: [0.92, 0.97, 1.08], sideTint: [0.78, 0.86, 1.16], charShade: 0.9, sunCol: "#cfe4ff", sunI: 2.4, sky: "#5a78e8", ground: "#5a48b8", hemiI: 0.8, fog: "#2a3a9c" });
const goldL = mk({ ...dayL, lit: [1.62, 1.22, 0.8], shade: [0.5, 0.42, 0.86], lift: [0.06, 0.03, 0.08], charTint: [1.06, 0.98, 0.9], sideTint: [1.0, 0.88, 0.98], sunCol: "#ffd080", ground: "#ffa060" });
const pinkL = mk({ ...goldL, lit: [1.5, 0.84, 0.96], shade: [0.42, 0.26, 0.82], lift: [0.07, 0.02, 0.1], charTint: [1.05, 0.93, 0.98], sideTint: [0.98, 0.78, 1.04], sunCol: "#ff9ab0", sky: "#b47ae8", ground: "#ff6aa0", fog: "#ff8ab0" });
const cityL = mk({ ...dayL, lit: [1.42, 1.3, 1.12], shade: [0.56, 0.6, 0.98] });
const officeL = mk({ ...cityL, lit: [1.38, 1.24, 1.06], shade: [0.58, 0.54, 0.94] });
const museumL = mk({ lit: [1.42, 1.18, 0.88], shade: [0.42, 0.48, 0.74], lift: [0.05, 0.04, 0.06], charTint: [1.04, 0.99, 0.94], sideTint: [0.95, 0.93, 1.02], charShade: 0.93, sunCol: "#ffdca0", sunI: 2.8, sky: "#a8e8c8", ground: "#d8a05a", hemiI: 0.95, fog: "#1c6a58" });
const spotL = mk({ ...museumL, lit: [1.5, 1.2, 0.84], shade: [0.3, 0.36, 0.7], lift: [0.03, 0.03, 0.07], fog: "#0e3a4a" });
const hallL = mk({ ...museumL, lit: [1.56, 1.28, 0.9], shade: [0.6, 0.5, 0.62], lift: [0.08, 0.05, 0.05], fog: "#c08a3a" });
const shadowL = mk({ ...dayL, lit: [0.86, 0.92, 1.12], shade: [0.4, 0.48, 0.94], charTint: [0.92, 0.95, 1.04], sunCol: "#c8dcff" });
const L = (light: LightPreset, c: string[], e: number[], sat: number, fog: [string, number, number], sunAz: number, sunEl: number, bounce: C3, sea: string[]): LookDef => ({ light, sky: { c, e }, fog, sat, bounce, sunAz, sunEl, near: 0.05, shadowMin: 6, cardGain: 1.03, sea });
const flat = (c: string) => [c, c, c, c, c], E = [0, 8, 19, 32, 50], EI = [0, 4, 11, 21, 38], SD = ["#22cfc4", "#12b4c4", "#2a96d8", "#7af0de", "#ffffff"];
export const LOOKS: Record<Look, LookDef> = {
  day: L(dayL, ["#d8fbf0", "#a4ecf4", "#62c8f4", "#3a9cf0", "#2a78e4"], EI, 1.2, ["#a8ecf0", 30, 260], 40, 46, [0.08, 0.1, 0.08], SD),
  dawn: L(dawnL, ["#fff0b8", "#ffc8a0", "#ff9ab0", "#a08af0", "#5a78ea"], EI, 1.2, ["#ffd0a8", 30, 260], 150, 24, [0.12, 0.07, 0.06], ["#38c8c0", "#3aa8c8", "#c08ad0", "#ffd8b8", "#fff0c0"]),
  eve: L(eveL, ["#ffe48a", "#ffb35e", "#ff8a78", "#d868b0", "#6a54d0"], EI, 1.2, ["#ffc070", 30, 260], 30, 20, [0.14, 0.07, 0.04], ["#2ab4b4", "#3a8ec4", "#e08a7a", "#ffd08a", "#fff0b0"]),
  night: L(nightL, ["#3f5ad8", "#2c3fb8", "#23308f", "#1b2374", "#151a5c"], EI, 1.16, ["#2a3a9c", 30, 240], 60, 52, [0.03, 0.05, 0.14], ["#1a6aa8", "#1c4a9c", "#2a3aa4", "#4aa8d8", "#fff0a0"]),
  gold: L(goldL, ["#fff2a0", "#ffd860", "#ffb040", "#ff8a4a", "#f06a6a"], EI, 1.2, ["#ffd070", 30, 260], 20, 18, [0.16, 0.09, 0.03], ["#2ab8a8", "#4aa4a0", "#f0a850", "#ffe08a", "#fff6c0"]),
  pink: L(pinkL, ["#ff9a8a", "#ff5a9a", "#c83cb0", "#7a34c4", "#4422a0"], EI, 1.22, ["#ff70a8", 30, 260], 12, 14, [0.16, 0.03, 0.12], ["#7a3ac0", "#a03ab8", "#f0509a", "#ff8ac0", "#ffe0a0"]),
  ship: L(dayL, ["#d8fbf0", "#a4ecf4", "#62c8f4", "#3a9cf0", "#2a78e4"], EI, 1.2, ["#a8ecf0", 40, 300], 46, 44, [0.08, 0.1, 0.1], SD),
  shadow: L(shadowL, ["#a8dcf0", "#7cc4ec", "#4aa0e0", "#2f7cd4", "#235ec4"], EI, 1.18, ["#8ac8e4", 30, 260], 40, 46, [0.04, 0.07, 0.12], ["#1a9cac", "#128aac", "#2274b8", "#58c8cc", "#d8f4ff"]),
  city: L(cityL, ["#fff4c8", "#c8ecff", "#8ad0ff", "#58b0fa", "#3c92f0"], EI, 1.18, ["#c8ecff", 24, 160], 42, 48, [0.09, 0.08, 0.08], SD),
  office: L(officeL, flat("#ffd9a0"), E, 1.16, ["#ffd9a0", 20, 120], 46, 52, [0.1, 0.07, 0.08], SD),
  kitchen: L(officeL, flat("#a8f0d8"), E, 1.16, ["#a8f0d8", 20, 120], 134, 50, [0.1, 0.08, 0.07], SD),
  museum: L(museumL, flat("#12584c"), E, 1.18, [museumL.fog, 10, 60], 48, 54, [0.1, 0.08, 0.04], SD),
  spot: L(spotL, flat("#0c3440"), E, 1.18, [spotL.fog, 7, 40], 62, 60, [0.08, 0.05, 0.05], SD),
  hall: L(hallL, flat("#a8742c"), E, 1.18, [hallL.fog, 14, 90], 56, 54, [0.14, 0.09, 0.03], SD),
};
