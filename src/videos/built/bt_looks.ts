// OWNER: lead. The per-look light rigs (rich + saturated, a clear dark / light pattern). The key light = a WORLD bearing (sunAz: deg toward the light, 90 = from the lens side (+z), 0 = from the screen-right) + an elevation.
//   noon  the sunny championship.   low  the sun has dropped under the rim: orange light, blue shadows as long as houses.   sunset  the same, pinker.   paper  a bright morning of coloured paper.   gala / galaHot  plum, gold and magenta.
import * as THREE from "three";
import { LIGHTS, LightPreset } from "../bridge/lights";
import { Look } from "./story";
type C3 = [number, number, number];
export type LookDef = { light: LightPreset; sky: { c: string[]; e: number[] }; fog: [string, number, number]; sat: number; bounce: C3; sunAz: number; sunEl: number; near: number; shadowMin: number; cardGain: number };
/** unit vector TOWARD the key light */
export const keyDir = (L: { sunAz: number; sunEl: number }) => { const b = THREE.MathUtils.degToRad(L.sunAz), e = THREE.MathUtils.degToRad(L.sunEl); return new THREE.Vector3(Math.cos(b) * Math.cos(e), Math.sin(e), Math.sin(b) * Math.cos(e)); };
const mk = (o: Partial<LightPreset>): LightPreset => ({ ...LIGHTS.golden, term: 0.1, lambert: 0.35, sideK: 0.9, charGrad: 0.05, actorShadow: true, bias: -0.0005, normalBias: 0.025, ...o });
const noonL = mk({ lit: [1.46, 1.32, 1.1], shade: [0.52, 0.5, 0.98], lift: [0.04, 0.04, 0.09], charTint: [1.03, 1.0, 0.97], sideTint: [0.95, 0.96, 1.05], charShade: 0.94, sunCol: "#fff0c8", sunI: 3, sky: "#c8ecff", ground: "#ffcf9a", hemiI: 1.0, fog: "#d8f0ff" });
const lowL = mk({ lit: [1.8, 1.1, 0.6], shade: [0.46, 0.38, 0.86], lift: [0.04, 0.03, 0.12], charTint: [1.07, 0.98, 0.9], sideTint: [0.98, 0.88, 1.04], charShade: 0.92, sunCol: "#ffc070", sunI: 3, sky: "#8a94ff", ground: "#ff9a62", hemiI: 0.95, fog: "#ffb070" });
const setL = mk({ ...lowL, lit: [1.78, 1.0, 0.66], shade: [0.48, 0.36, 0.84], charTint: [1.06, 0.96, 0.93], ground: "#ff8a72", sky: "#a080ff", fog: "#ff9a80" });
const paperL = mk({ lit: [1.36, 1.26, 1.12], shade: [0.66, 0.62, 0.96], lift: [0.05, 0.05, 0.07], charTint: [1.03, 1.0, 0.98], sideTint: [0.96, 0.95, 1.03], charShade: 0.95, sunCol: "#fff0d0", sunI: 2.9, sky: "#d8f4ff", ground: "#ffdca0", hemiI: 1.0, fog: "#d0f4f4" });
const galaL = mk({ lit: [1.36, 1.1, 1.14], shade: [0.56, 0.36, 0.86], lift: [0.05, 0.02, 0.08], charTint: [1.03, 0.98, 1.0], sideTint: [0.98, 0.88, 1.05], charShade: 0.93, sunCol: "#ffe8c8", sunI: 2.8, sky: "#ffb0e8", ground: "#8a3ad0", hemiI: 0.95, fog: "#3a1470" });
const hotL = mk({ ...galaL, lit: [1.6, 1.26, 0.98], shade: [0.66, 0.4, 0.74], lift: [0.08, 0.04, 0.06], charTint: [1.06, 1.0, 0.95], ground: "#ffb040" });
const L = (light: LightPreset, c: string[], e: number[], sat: number, fog: [string, number, number], sunAz: number, sunEl: number, bounce: C3): LookDef => ({ light, sky: { c, e }, fog, sat, bounce, sunAz, sunEl, near: 0.05, shadowMin: 9, cardGain: 1.03 });
const flat = (c: string) => [c, c, c, c, c], E = [0, 8, 19, 32, 50];
export const LOOKS: Record<Look, LookDef> = {
  noon: L(noonL, ["#e0fbff", "#a8eaff", "#58ccf8", "#2aa6f0", "#1a80e0"], [0, 8, 17, 28, 46], 1.18, ["#d8f2ff", 16, 90], 142, 50, [0.1, 0.08, 0.06]),
  low: L(lowL, ["#fff0a0", "#ffc85a", "#ff9a50", "#f06a78", "#8a54c8"], [0, 9, 16, 26, 42], 1.22, ["#ffb870", 14, 80], 160, 17, [0.16, 0.07, 0.04]),
  sunset: L(setL, ["#ffe48a", "#ffae5a", "#ff7a6a", "#d850a0", "#6a40c0"], [0, 9, 16, 26, 42], 1.22, ["#ff9a80", 14, 80], 160, 17, [0.16, 0.06, 0.06]),
  paper: L(paperL, ["#c8fff0", "#8af0ea", "#4fdce4", "#2fc4dc", "#22a8d0"], [0, 6, 14, 26, 44], 1.18, ["#b8f4f0", 14, 60], 128, 46, [0.09, 0.08, 0.07]),
  gala: L(galaL, flat("#30105e"), E, 1.18, [galaL.fog, 10, 50], 60, 46, [0.1, 0.04, 0.12]),
  galaHot: L(hotL, flat("#4a1470"), E, 1.2, [galaL.fog, 12, 60], 60, 46, [0.14, 0.08, 0.06]),
};
