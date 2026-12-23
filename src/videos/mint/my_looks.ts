// OWNER: lead. The per-look light rigs (rich + saturated, a clear dark / light pattern). The key light = a WORLD bearing (sunAz: deg toward the light, 90 = from the lens side (+z), 0 = from the screen-right) + an elevation.
//   hot  blazing low afternoon gold, long blue shadows.   ice  the same island frozen: glacier light.   dusk  the sun has gone into the sea haze: violet + lantern gold.   night / winter  the dormitory asleep / switched on.
//   brain / alarm  petrol + plum, the red lamp.   field  the last sun through the leaves.   bath  a bright morning.
import * as THREE from "three";
import { LIGHTS, LightPreset } from "../bridge/lights";
import { Look } from "./story";
type C3 = [number, number, number];
export type LookDef = { light: LightPreset; sky: { c: string[]; e: number[] }; fog: [string, number, number]; sat: number; bounce: C3; sunAz: number; sunEl: number; near: number; shadowMin: number; cardGain: number };
/** unit vector TOWARD the key light */
export const keyDir = (L: { sunAz: number; sunEl: number }) => { const b = THREE.MathUtils.degToRad(L.sunAz), e = THREE.MathUtils.degToRad(L.sunEl); return new THREE.Vector3(Math.cos(b) * Math.cos(e), Math.sin(e), Math.sin(b) * Math.cos(e)); };
const mk = (o: Partial<LightPreset>): LightPreset => ({ ...LIGHTS.golden, term: 0.1, lambert: 0.35, sideK: 0.9, charGrad: 0.05, actorShadow: true, bias: -0.0005, normalBias: 0.025, ...o });
const hotL = mk({ lit: [1.52, 1.32, 1.06], shade: [0.46, 0.54, 1.0], lift: [0.05, 0.04, 0.09], charTint: [1.05, 0.99, 0.94], sideTint: [0.98, 0.9, 1.02], charShade: 0.92, sunCol: "#ffdf9c", sunI: 2.9, sky: "#9fd0ff", ground: "#ffb072", hemiI: 1.0, fog: "#ffd8a8" });
const iceL = mk({ ...hotL, lit: [0.86, 1.06, 1.24], shade: [0.26, 0.48, 0.96], lift: [0.04, 0.09, 0.17], charTint: [0.94, 1.0, 1.06], sideTint: [0.8, 0.96, 1.14], sunCol: "#e4f6ff", sunI: 2.6, sky: "#a8e4ff", ground: "#7fb8f4", hemiI: 1.0, fog: "#c8ecff" });
const duskL = mk({ ...hotL, lit: [0.98, 0.7, 0.92], shade: [0.34, 0.3, 0.78], lift: [0.05, 0.03, 0.1], charTint: [1.0, 0.95, 0.99], sideTint: [0.88, 0.82, 1.1], sunCol: "#ff9ec0", sunI: 2.1, sky: "#8c8cf0", ground: "#b86aa8", hemiI: 0.9, fog: "#c080b8" });
const nightL = mk({ lit: [0.98, 0.84, 0.86], shade: [0.34, 0.36, 0.78], lift: [0.03, 0.03, 0.09], charTint: [0.96, 0.97, 1.03], sideTint: [0.84, 0.86, 1.12], charShade: 0.92, sunCol: "#ffcf9a", sunI: 2.1, sky: "#6a7ad8", ground: "#6a4a98", hemiI: 0.8, fog: "#1f2a68" });
const wintL = mk({ ...nightL, lit: [1.04, 1.28, 1.5], shade: [0.4, 0.62, 1.12], lift: [0.05, 0.11, 0.2], charTint: [1.0, 1.02, 1.04], sideTint: [0.86, 1.0, 1.12], sunCol: "#dff6ff", sunI: 2.8, sky: "#8fe0ff", ground: "#6fb0ff", hemiI: 1.0, fog: "#5fb8f4" });
const brainL = mk({ lit: [1.2, 1.1, 1.06], shade: [0.38, 0.42, 0.82], lift: [0.03, 0.04, 0.1], charTint: [1.01, 0.99, 0.99], sideTint: [0.88, 0.9, 1.1], charShade: 0.93, sunCol: "#ffe4bc", sunI: 2.5, sky: "#7fc8e8", ground: "#8a5ab0", hemiI: 0.85, fog: "#1f3a6a" });
const alarmL = mk({ ...brainL, lit: [1.42, 0.82, 0.8], shade: [0.56, 0.24, 0.56], lift: [0.09, 0.02, 0.06], charTint: [1.05, 0.95, 0.95], sideTint: [1.06, 0.82, 0.96], sunCol: "#ff8a72", sunI: 2.8, sky: "#ff8a9a", ground: "#c04a8a", hemiI: 0.95, fog: "#8a2a5a" });
const fieldL = mk({ lit: [1.6, 1.22, 0.74], shade: [0.3, 0.46, 0.66], lift: [0.03, 0.06, 0.07], charTint: [1.05, 0.99, 0.92], sideTint: [0.94, 0.94, 0.96], charShade: 0.92, sunCol: "#ffcf72", sunI: 3.0, sky: "#a8dca0", ground: "#e09a5a", hemiI: 0.9, fog: "#ffd07a" });
const bathL = mk({ lit: [1.38, 1.3, 1.16], shade: [0.6, 0.72, 0.96], lift: [0.05, 0.06, 0.08], charTint: [1.03, 1.0, 0.98], sideTint: [0.93, 0.97, 1.04], charShade: 0.94, sunCol: "#fff0c8", sunI: 2.9, sky: "#d8f4ff", ground: "#ffd8b8", hemiI: 1.0, fog: "#d8f4f0" });
const L = (light: LightPreset, c: string[], e: number[], sat: number, fog: [string, number, number], sunAz: number, sunEl: number, bounce: C3): LookDef => ({ light, sky: { c, e }, fog, sat, bounce, sunAz, sunEl, near: 0.05, shadowMin: 6, cardGain: 1.03 });
const flat = (c: string) => [c, c, c, c, c], E = [0, 8, 19, 32, 50], EB = [0, 5, 13, 26, 46];
export const LOOKS: Record<Look, LookDef> = {
  hot: L(hotL, ["#ffe6a0", "#ffd49a", "#c8dcd8", "#58b8ee", "#1f7fe0"], [0, 3.5, 9, 17, 32], 1.18, ["#ffcf9c", 14, 300], 38, 30, [0.16, 0.1, 0.05]),
  ice: L(iceL, ["#d4f6ff", "#86d8fa", "#46a8f2", "#2470dc", "#163fa8"], [0, 3.5, 9, 17, 32], 1.24, ["#a4e2ff", 26, 420], 38, 30, [0.03, 0.09, 0.16]),
  dusk: L(duskL, ["#ff9a72", "#f0708e", "#9a5cc4", "#4a48b8", "#26307e"], EB, 1.18, ["#c878a8", 14, 260], 20, 26, [0.12, 0.05, 0.08]),
  night: L(nightL, flat("#1a2660"), E, 1.14, [nightL.fog, 10, 60], 128, 46, [0.05, 0.05, 0.12]),
  winter: L(wintL, flat("#4aa8ee"), E, 1.14, [wintL.fog, 10, 60], 128, 46, [0.05, 0.12, 0.18]),
  brain: L(brainL, flat("#1f3a6a"), E, 1.13, [brainL.fog, 12, 80], 128, 46, [0.06, 0.07, 0.12]),
  alarm: L(alarmL, flat("#8a2a5a"), E, 1.16, [alarmL.fog, 12, 80], 128, 46, [0.16, 0.03, 0.06]),
  field: L(fieldL, ["#ffe9a0", "#ffc862", "#ff9a52", "#e8705a", "#a04a78"], EB, 1.18, [fieldL.fog, 5, 46], -62, 24, [0.12, 0.16, 0.04]),
  bath: L(bathL, flat("#a8e4ff"), E, 1.12, [bathL.fog, 14, 90], 128, 48, [0.08, 0.1, 0.1]),
};
