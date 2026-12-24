// OWNER: lead. The per-look light rigs (rich + saturated, a clear dark / light pattern). The key light = a WORLD bearing (sunAz: deg toward the light, 90 = from the lens side (+z), 0 = from the screen-right, -90 = from BEHIND the set) + an elevation.
//   gold = the low sun behind the land: long shadows run over the carpet to the lens.   tunnel = the dark between the blocks.   night / moon = moonlight, warm windows.   lab / morning = the sleep lab.   deep = the shaft.   sea / calm = inside the head.
import * as THREE from "three";
import { LIGHTS, LightPreset } from "../bridge/lights";
import { Look } from "./story";
type C3 = [number, number, number];
export type LookDef = { light: LightPreset; sky: { c: string[]; e: number[] }; fog: [string, number, number]; sat: number; bounce: C3; sunAz: number; sunEl: number; near: number; shadowMin: number; cardGain: number; pano: string[] };
/** unit vector TOWARD the key light */
export const keyDir = (L: { sunAz: number; sunEl: number }) => { const b = THREE.MathUtils.degToRad(L.sunAz), e = THREE.MathUtils.degToRad(L.sunEl); return new THREE.Vector3(Math.cos(b) * Math.cos(e), Math.sin(e), Math.sin(b) * Math.cos(e)); };
const mk = (o: Partial<LightPreset>): LightPreset => ({ ...LIGHTS.golden, term: 0.1, lambert: 0.35, sideK: 0.9, charGrad: 0.05, actorShadow: true, bias: -0.0005, normalBias: 0.025, ...o });
const goldL = mk({ lit: [1.72, 1.2, 0.7], shade: [0.7, 0.58, 0.86], lift: [0.06, 0.04, 0.09], charTint: [1.07, 0.98, 0.89], sideTint: [0.96, 0.9, 1.0], charShade: 0.95, sunCol: "#ffc860", sunI: 3, sky: "#ffd8b8", ground: "#ff9a5a", hemiI: 1, fog: "#d8a0b8", term: 0.06, lambert: 0.14 });
const tunL = mk({ lit: [0.82, 0.6, 0.62], shade: [0.34, 0.26, 0.6], lift: [0.03, 0.02, 0.07], charTint: [0.92, 0.84, 0.92], sideTint: [0.9, 0.8, 1.0], charShade: 0.92, sunCol: "#ffb080", sunI: 2.2, sky: "#8a70d0", ground: "#e08050", hemiI: 0.8, fog: "#2a1c60" });
const nightL = mk({ lit: [0.86, 1.0, 1.42], shade: [0.3, 0.34, 0.82], lift: [0.03, 0.04, 0.1], charTint: [0.97, 0.98, 1.05], sideTint: [0.9, 0.94, 1.1], charShade: 0.94, sunCol: "#c0d8ff", sunI: 2.6, sky: "#8aa0ff", ground: "#c08a7a", hemiI: 0.9, fog: "#3a4a9a" });
const moonL = mk({ ...nightL, lit: [1.2, 1.16, 1.36], shade: [0.38, 0.36, 0.84], fog: "#2a2f80" });
const labL = mk({ lit: [1.34, 1.3, 1.2], shade: [0.6, 0.66, 0.92], lift: [0.05, 0.05, 0.08], charTint: [1.03, 1.0, 0.98], sideTint: [0.95, 0.97, 1.03], charShade: 0.95, sunCol: "#fff4e0", sunI: 2.9, sky: "#d8fff4", ground: "#ffc0a8", hemiI: 1, fog: "#c8f4e4" });
const morningL = mk({ ...labL, lit: [1.62, 1.28, 0.9], shade: [0.62, 0.56, 0.86], charTint: [1.07, 0.99, 0.91], sunCol: "#ffd890", sky: "#fff0d0", ground: "#ffb088" });
const deepL = mk({ ...labL, lit: [1.22, 1.14, 1.22], shade: [0.5, 0.48, 0.92], sky: "#d0d0ff", ground: "#a090ff" });
const seaL = mk({ lit: [1.32, 1.16, 1.2], shade: [0.52, 0.42, 0.9], lift: [0.05, 0.04, 0.09], charTint: [1.03, 0.98, 1.0], sideTint: [0.96, 0.92, 1.06], charShade: 0.95, sunCol: "#fff0e0", sunI: 2.8, sky: "#ffd0f0", ground: "#8a9aff", hemiI: 1, fog: "#b040b0" });
const calmL = mk({ ...seaL, lit: [1.4, 1.24, 1.16] });
const L = (light: LightPreset, c: string[], e: number[], sat: number, fog: [string, number, number], sunAz: number, sunEl: number, bounce: C3): LookDef => ({ light, sky: { c, e }, fog, sat, bounce, sunAz, sunEl, near: 0.05, shadowMin: 6, cardGain: 1.03, pano: [] });
const E = [-8, 2, 7, 14, 30], flat = (c: string) => [c, c, c, c, c], NS = ["#5a6ad8", "#4a58c8", "#3440a8", "#262c88", "#1a1c66"];
export const LOOKS: Record<Look, LookDef> = {
  gold: L(goldL, ["#ffd27a", "#ffc070", "#f7a890", "#8fa8d8", "#4a8cd8"], E, 1.2, ["#e0a4b0", 9, 62], -58, 23, [0.16, 0.1, 0.1]),
  tunnel: L(tunL, ["#4a3a90", "#40328a", "#342a7c", "#2a226c", "#1e1858"], E, 1.15, ["#3a2c78", 9, 50], -58, 40, [0.1, 0.06, 0.12]),
  night: L(nightL, NS, E, 1.16, ["#4654b4", 8, 60], 42, 46, [0.09, 0.07, 0.12]),
  moon: L(moonL, NS, E, 1.18, ["#3038a0", 160, 620], 58, 44, [0.1, 0.08, 0.12]),
  lab: L(labL, flat("#c8f4e4"), E, 1.16, ["#c8f4e4", 30, 200], 52, 48, [0.09, 0.09, 0.08]),
  deep: L(deepL, flat("#1c2c8c"), E, 1.18, ["#1c2c8c", 30, 200], 52, 50, [0.08, 0.07, 0.12]),
  morning: L(morningL, flat("#ffe0b0"), E, 1.18, ["#ffe0b0", 30, 200], 128, 30, [0.12, 0.09, 0.06]),
  sea: L(seaL, flat("#8a34a8"), E, 1.16, ["#8a34a8", 40, 200], 54, 50, [0.1, 0.07, 0.1]),
  calm: L(calmL, flat("#8a34a8"), E, 1.18, ["#8a34a8", 40, 200], 54, 50, [0.12, 0.08, 0.1]),
};
