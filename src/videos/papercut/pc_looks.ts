// OWNER: lead. The per-look light rigs (rich + saturated, a clear dark / light pattern). The key light = a WORLD bearing (sunAz: deg toward the light, 90 = from + z, 0 = from + x) + an elevation.
//   gold = the low sun over the far end of the street: the left row of houses burns, the right one stands in blue shade.   dusk = everything blue.   eve = the last red light behind the street full of sheets.   city / open = the alarm city asleep / wide open.   layers = the cut from the side.   lab / drum = the laboratory.
import * as THREE from "three";
import { LIGHTS, LightPreset } from "../bridge/lights";
import { Look } from "./story";
type C3 = [number, number, number];
export type LookDef = { light: LightPreset; sky: { c: string[]; e: number[] }; fog: [string, number, number]; sat: number; bounce: C3; sunAz: number; sunEl: number; near: number; shadowMin: number; cardGain: number; pano: string[] };
/** unit vector TOWARD the key light */
export const keyDir = (L: { sunAz: number; sunEl: number }) => { const b = THREE.MathUtils.degToRad(L.sunAz), e = THREE.MathUtils.degToRad(L.sunEl); return new THREE.Vector3(Math.cos(b) * Math.cos(e), Math.sin(e), Math.sin(b) * Math.cos(e)); };
const mk = (o: Partial<LightPreset>): LightPreset => ({ ...LIGHTS.golden, term: 0.08, lambert: 0.12, sideK: 0.92, charGrad: 0.05, actorShadow: true, bias: -0.0005, normalBias: 0.025, ...o });
const goldL = mk({ lit: [1.66, 1.2, 0.74], shade: [0.44, 0.3, 0.74], lift: [0.05, 0.015, 0.13], charTint: [1.07, 0.98, 0.88], sideTint: [0.96, 0.9, 1.0], charShade: 0.95, sunCol: "#ffc860", sunI: 3, sky: "#ffd8b8", ground: "#ff9a5a", hemiI: 1, fog: "#ffc080" });
const duskL = mk({ lit: [0.42, 0.5, 1.06], shade: [0.28, 0.34, 0.86], lift: [0.03, 0.05, 0.2], charTint: [0.9, 0.94, 1.08], sideTint: [0.9, 0.94, 1.1], charShade: 0.94, sunCol: "#b0c4ff", sunI: 2.4, sky: "#8aa0ff", ground: "#6a7ad0", hemiI: 0.9, fog: "#4a58b8" });
const eveL = mk({ ...goldL, lit: [1.7, 0.96, 0.62], shade: [0.36, 0.2, 0.6], lift: [0.05, 0.01, 0.12], charTint: [1.05, 0.9, 0.88], fog: "#e0606a" });
const cityL = mk({ lit: [1.0, 0.8, 1.0], shade: [0.46, 0.34, 0.74], lift: [0.03, 0.02, 0.07], lambert: 0.3, sunCol: "#ffd0c0", sunI: 2.6, sky: "#c0a0ff", ground: "#ff9080", hemiI: 1, fog: "#3a2080" });
const openL = mk({ ...cityL, lit: [1.5, 1.36, 1.12], shade: [0.62, 0.56, 0.9] });
const layL = mk({ lit: [1.42, 1.24, 1.02], shade: [0.62, 0.5, 0.86], lift: [0.05, 0.03, 0.08], lambert: 0.25, sunCol: "#fff0d8", sunI: 2.8, sky: "#fff0d8", ground: "#ffb0a0", hemiI: 1, fog: "#ffd8a0" });
const labL = mk({ lit: [1.34, 1.32, 1.24], shade: [0.62, 0.7, 1.0], lift: [0.05, 0.05, 0.09], charTint: [1.02, 1.0, 0.98], sideTint: [0.95, 0.97, 1.03], charShade: 0.95, lambert: 0.3, sunCol: "#fff8e8", sunI: 2.9, sky: "#e8f4ff", ground: "#fff0b0", hemiI: 1, fog: "#e8f0ff" });
const drumL = mk({ ...labL, lit: [0.86, 0.8, 1.06], shade: [0.42, 0.42, 0.88], charTint: [1.0, 0.95, 0.98] });
const L = (light: LightPreset, c: string[], e: number[], sat: number, fog: [string, number, number], sunAz: number, sunEl: number, bounce: C3): LookDef => ({ light, sky: { c, e }, fog, sat, bounce, sunAz, sunEl, near: 0.05, shadowMin: 9, cardGain: 1.03, pano: [] });
const E = [-8, 4, 11, 20, 38], flat = (c: string) => [c, c, c, c, c];
export const LOOKS: Record<Look, LookDef> = {
  gold: L(goldL, ["#ffe08a", "#ffc05a", "#ff8f62", "#e87a9a", "#2f9ab8"], E, 1.2, ["#ffb870", 10, 70], 52, 19, [0.13, 0.08, 0.07]),
  dusk: L(duskL, ["#6a7ae8", "#4a5cd0", "#3444ac", "#262f88", "#181c60"], E, 1.12, ["#3a44b8", 3, 22], 52, 30, [0.06, 0.06, 0.12]),
  eve: L(eveL, ["#ffc85a", "#ff8a3a", "#f0506a", "#a0388c", "#3a2470"], E, 1.2, ["#e0586a", 12, 80], 88, 27, [0.13, 0.05, 0.06]),
  city: L(cityL, flat("#2a1766"), E, 1.15, ["#2a1766", 12, 60], 60, 50, [0.1, 0.06, 0.12]),
  open: L(openL, ["#ffe9a8", "#ffd878", "#8fdcf0", "#5cc4ee", "#3aa4e4"], E, 1.16, ["#ffd890", 16, 90], 60, 58, [0.1, 0.08, 0.1]),
  layers: L(layL, ["#ffe4a8", "#ffd68a", "#ffc87a", "#7fd4e4", "#4ab4dc"], E, 1.16, ["#ffd8a0", 40, 200], 58, 50, [0.1, 0.07, 0.08]),
  lab: L(labL, flat("#e8f0ff"), E, 1.16, ["#e8f0ff", 40, 200], 56, 48, [0.08, 0.08, 0.1]),
  drum: L(drumL, flat("#6a78c8"), E, 1.16, ["#6a78c8", 40, 200], 56, 48, [0.08, 0.07, 0.12]),
};
