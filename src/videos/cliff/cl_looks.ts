// OWNER: lead. The per-look light rigs (rich + saturated, a clear dark / light pattern). The key light = a WORLD bearing (sunAz: deg toward the light, 90 = from + z, 0 = from + x) + an elevation.
//   sun = the low evening sun over the clouds; calm = the mint light of the quiet stretch; night / deep = the moon, the dark cloud; hall = the brain; lab / labdim; cliff = the last magenta light; map = daylight. cl = the clouds (light, middle, shade), tr = the track (plate, plate, lit plate).
import * as THREE from "three";
import { LIGHTS, LightPreset } from "../bridge/lights";
import { Look } from "./story";
type C3 = [number, number, number];
export type LookDef = { light: LightPreset; sky: { c: string[]; e: number[] }; fog: [string, number, number]; sat: number; bounce: C3; sunAz: number; sunEl: number; near: number; shadowMin: number; cardGain: number; pano: string[]; cl: [string, string, string]; tr: [string, string, string] };
/** unit vector TOWARD the key light */
export const keyDir = (L: { sunAz: number; sunEl: number }) => { const b = THREE.MathUtils.degToRad(L.sunAz), e = THREE.MathUtils.degToRad(L.sunEl); return new THREE.Vector3(Math.cos(b) * Math.cos(e), Math.sin(e), Math.sin(b) * Math.cos(e)); };
const mk = (o: Partial<LightPreset>): LightPreset => ({ ...LIGHTS.golden, term: 0.08, lambert: 0.12, sideK: 0.92, charGrad: 0.05, actorShadow: true, bias: -0.0005, normalBias: 0.025, ...o });
const sunL = mk({ lit: [1.62, 1.22, 0.84], shade: [0.5, 0.36, 0.86], lift: [0.05, 0.02, 0.13], charTint: [1.06, 0.99, 0.92], sideTint: [0.97, 0.92, 1.0], charShade: 0.95, sunCol: "#ffcc78", sunI: 3, sky: "#ffdcc8", ground: "#ff9a8a", hemiI: 1, fog: "#ffb090" });
const calmL = mk({ ...sunL, lit: [1.18, 0.98, 1.0], shade: [0.46, 0.4, 0.86], charTint: [1.0, 0.97, 0.98] });
const nightL = mk({ lit: [0.62, 0.74, 1.3], shade: [0.28, 0.3, 0.8], lift: [0.03, 0.04, 0.17], charTint: [0.95, 0.97, 1.05], sideTint: [0.9, 0.94, 1.1], charShade: 0.94, sunCol: "#b0c4ff", sunI: 2.5, sky: "#8aa0ff", ground: "#7a6ad8", hemiI: 0.9, fog: "#3a3aa8" });
const deepL = mk({ ...nightL, lit: [0.34, 0.42, 0.95], shade: [0.2, 0.22, 0.62] });
const hallL = mk({ lit: [1.24, 1.0, 1.02], shade: [0.42, 0.32, 0.86], lift: [0.04, 0.02, 0.1], charTint: [1.03, 0.98, 0.98], sideTint: [0.95, 0.92, 1.05], charShade: 0.95, lambert: 0.25, sunCol: "#ffe0b0", sunI: 2.7, sky: "#c0a8ff", ground: "#ff9a70", hemiI: 1, fog: "#2a1880" });
const labL = mk({ lit: [1.4, 1.34, 1.18], shade: [0.68, 0.72, 1.0], lift: [0.05, 0.05, 0.09], charTint: [1.03, 1.0, 0.98], sideTint: [0.95, 0.97, 1.03], charShade: 0.95, lambert: 0.3, sunCol: "#fff4d8", sunI: 2.9, sky: "#e8f4ff", ground: "#fff0b0", hemiI: 1, fog: "#c8ecff" });
const dimL = mk({ ...labL, lit: [0.34, 0.42, 0.92], shade: [0.2, 0.24, 0.66], charTint: [0.92, 0.95, 1.06] });
const cliffL = mk({ lit: [0.98, 0.76, 1.3], shade: [0.34, 0.24, 0.84], lift: [0.04, 0.02, 0.16], charTint: [1.0, 0.95, 1.02], sideTint: [0.94, 0.9, 1.08], charShade: 0.94, sunCol: "#ffc0e0", sunI: 2.7, sky: "#b08aff", ground: "#ff7ab0", hemiI: 1, fog: "#6a3ac0" });
const mapL = mk({ lit: [1.5, 1.32, 1.06], charTint: [1.0, 0.98, 0.92], sideTint: [0.96, 0.92, 1.02], shade: [0.62, 0.56, 0.96], lift: [0.05, 0.03, 0.1], lambert: 0.25, sunCol: "#fff0d0", sunI: 2.9, sky: "#fff0e0", ground: "#ffb0c0", hemiI: 1, fog: "#ffd8c0" });
const L = (light: LightPreset, c: string[], e: number[], sat: number, fog: [string, number, number], sunAz: number, sunEl: number, bounce: C3): Omit<LookDef, "cl" | "tr"> => ({ light, sky: { c, e }, fog, sat, bounce, sunAz, sunEl, near: 0.05, shadowMin: 9, cardGain: 1.03, pano: [] });
const E = [-8, 4, 11, 20, 40], flat = (c: string) => [c, c, c, c, c];
type Rest = { cl: [string, string, string]; tr: [string, string, string] };
const Q = (o: Omit<LookDef, "cl" | "tr">, r: Rest): LookDef => ({ ...o, ...r });
export const LOOKS: Record<Look, LookDef> = {
  sun: Q(L(sunL, ["#ffd9a0", "#ffb892", "#f78fb4", "#a06ae0", "#5a4ad8"], E, 1.2, ["#ffb8a0", 24, 120], 118, 24, [0.13, 0.08, 0.08]), { cl: ["#fff3dc", "#ffb6a8", "#b87ad8"], tr: ["#3fd0e8", "#7af0f0", "#fff6a8"] }),
  calm: Q(L(calmL, ["#bff0e8", "#8adfe6", "#8fb4f0", "#a78cec", "#7a6ae0"], E, 1.16, ["#a8e0ea", 24, 120], 118, 34, [0.1, 0.09, 0.1]), { cl: ["#ffffff", "#c4e8f4", "#8aa4ec"], tr: ["#3ac0d8", "#6ae0e8", "#e8fff0"] }),
  night: Q(L(nightL, ["#7a86f0", "#5a5cd8", "#3f3cb8", "#2a2690", "#1b1768"], E, 1.14, ["#4a48c0", 22, 110], 128, 34, [0.06, 0.06, 0.12]), { cl: ["#c4ccff", "#7a7ee8", "#3c36a8"], tr: ["#2a9ae0", "#4ac8f8", "#c0fff0"] }),
  deep: Q(L(deepL, flat("#181858"), E, 1.12, ["#1c1c68", 8, 34], 128, 34, [0.05, 0.05, 0.12]), { cl: ["#5258c8", "#30309a", "#1a1860"], tr: ["#1a5aa8", "#2a80d0", "#5ad0e8"] }),
  hall: Q(L(hallL, flat("#1c0f5a"), E, 1.16, ["#1c0f5a", 30, 160], 62, 42, [0.09, 0.06, 0.1]), { cl: ["#fff", "#fff", "#fff"], tr: ["#fff", "#fff", "#fff"] }),
  lab: Q(L(labL, flat("#c8ecff"), E, 1.16, ["#c8ecff", 60, 300], 118, 44, [0.09, 0.09, 0.08]), { cl: ["#fff", "#fff", "#fff"], tr: ["#fff", "#fff", "#fff"] }),
  labdim: Q(L(dimL, flat("#26307a"), E, 1.12, ["#26307a", 60, 300], 118, 44, [0.05, 0.06, 0.1]), { cl: ["#fff", "#fff", "#fff"], tr: ["#fff", "#fff", "#fff"] }),
  cliff: Q(L(cliffL, ["#ff9a8a", "#f0609a", "#a83cc0", "#5a2aa8", "#2c1a80"], E, 1.18, ["#a848b8", 30, 170], 60, 30, [0.1, 0.06, 0.12]), { cl: ["#e8eeff", "#b0b8f6", "#6a58d0"], tr: ["#2ab0e8", "#5ae0f8", "#fff0a0"] }),
  map: Q(L(mapL, ["#ffcf9a", "#ffb09a", "#f78fb8", "#a07cf0", "#6a70e8"], E, 1.16, ["#ffb8b0", 40, 200], 62, 48, [0.1, 0.08, 0.09]), { cl: ["#ffffff", "#ffd0d8", "#c08ae0"], tr: ["#3ac8e0", "#74ecee", "#fff6b0"] }),
};
