// OWNER: lead. The per-look light rigs (rich + saturated, a clear dark / light pattern). The key light = a WORLD bearing (sunAz: deg toward the light, 90 = from the lens side (+z), 0 = from the screen-right) + an elevation.
//   gold  the garden party in low evening gold.   stare  the same park when only ONE stands in the light: plum and night blue.   truth  the real evening: honest, clear, warm.   night / silver  the bedroom by lamps / by the moon.
//   brain / show  the night shift: petrol + orange, then the raspberry gala.   study  a bright morning lecture room.   dream  the same room as he imagines it.   pop  the row of thoughts.
import * as THREE from "three";
import { LIGHTS, LightPreset } from "../bridge/lights";
import { Look } from "./story";
type C3 = [number, number, number];
export type LookDef = { light: LightPreset; sky: { c: string[]; e: number[] }; fog: [string, number, number]; sat: number; bounce: C3; sunAz: number; sunEl: number; near: number; shadowMin: number; cardGain: number };
/** unit vector TOWARD the key light */
export const keyDir = (L: { sunAz: number; sunEl: number }) => { const b = THREE.MathUtils.degToRad(L.sunAz), e = THREE.MathUtils.degToRad(L.sunEl); return new THREE.Vector3(Math.cos(b) * Math.cos(e), Math.sin(e), Math.sin(b) * Math.cos(e)); };
const mk = (o: Partial<LightPreset>): LightPreset => ({ ...LIGHTS.golden, term: 0.1, lambert: 0.35, sideK: 0.9, charGrad: 0.05, actorShadow: true, bias: -0.0005, normalBias: 0.025, ...o });
const goldL = mk({ lit: [1.56, 1.26, 0.9], shade: [0.42, 0.42, 0.92], lift: [0.05, 0.03, 0.09], charTint: [1.05, 0.99, 0.93], sideTint: [0.98, 0.9, 1.0], charShade: 0.92, sunCol: "#ffd890", sunI: 2.9, sky: "#a8c4ff", ground: "#ffb072", hemiI: 1.0, fog: "#ffcf9a" });
const stareL = mk({ ...goldL, lit: [1.06, 0.82, 1.06], shade: [0.36, 0.28, 0.82], lift: [0.05, 0.02, 0.1], charTint: [1.04, 0.99, 0.97], sideTint: [0.94, 0.86, 1.06], sunCol: "#ffb0c0", sunI: 2.4, sky: "#7a78e0", ground: "#a85aa8", hemiI: 0.9, fog: "#6a4a9c" });
const truthL = mk({ ...goldL, lit: [1.5, 1.28, 0.98], shade: [0.46, 0.5, 0.9], fog: "#ffdcae" });
const nightL = mk({ lit: [1.08, 0.92, 0.82], shade: [0.34, 0.4, 0.9], lift: [0.03, 0.04, 0.11], charTint: [1.0, 0.98, 0.99], sideTint: [0.86, 0.88, 1.12], charShade: 0.92, sunCol: "#ffc98a", sunI: 2.3, sky: "#6a86e8", ground: "#7a4a98", hemiI: 0.85, fog: "#1f2f78" });
const silverL = mk({ ...nightL, lit: [0.98, 1.12, 1.34], shade: [0.34, 0.46, 1.0], lift: [0.04, 0.07, 0.15], charTint: [0.98, 1.01, 1.05], sideTint: [0.84, 0.96, 1.14], sunCol: "#d8ecff", sunI: 2.6, sky: "#8fb8ff", ground: "#6f7af0", hemiI: 0.95, fog: "#3f68c8" });
const brainL = mk({ lit: [1.24, 1.04, 0.96], shade: [0.34, 0.42, 0.86], lift: [0.03, 0.04, 0.1], charTint: [1.02, 0.99, 0.98], sideTint: [0.88, 0.9, 1.1], charShade: 0.93, sunCol: "#ffd8a4", sunI: 2.5, sky: "#7fc8e8", ground: "#8a5ab0", hemiI: 0.85, fog: "#1d3568" });
const showL = mk({ ...brainL, lit: [1.42, 1.06, 0.94], shade: [0.6, 0.26, 0.66], lift: [0.08, 0.02, 0.08], charTint: [1.05, 0.98, 0.97], sideTint: [1.02, 0.84, 1.0], sunCol: "#ffd070", sunI: 2.8, sky: "#ff9ac8", ground: "#c04a9a", hemiI: 0.95, fog: "#7a1f6a" });
const studyL = mk({ lit: [1.36, 1.24, 1.06], shade: [0.56, 0.62, 0.96], lift: [0.05, 0.05, 0.08], charTint: [1.03, 1.0, 0.97], sideTint: [0.93, 0.95, 1.04], charShade: 0.94, sunCol: "#ffedc0", sunI: 2.9, sky: "#d0ecff", ground: "#ffcfa0", hemiI: 1.0, fog: "#cfe8f4" });
const dreamL = mk({ ...studyL, lit: [0.92, 0.72, 1.02], shade: [0.42, 0.3, 0.84], lift: [0.05, 0.02, 0.1], charTint: [1.01, 0.97, 1.02], sideTint: [0.94, 0.86, 1.08], sunCol: "#ffb8e0", sunI: 2.2, sky: "#a890ff", ground: "#c070d0", hemiI: 0.9, fog: "#7a4ab8" });
const popL = mk({ ...studyL, lit: [1.42, 1.28, 1.1], shade: [0.6, 0.52, 0.94] });
const L = (light: LightPreset, c: string[], e: number[], sat: number, fog: [string, number, number], sunAz: number, sunEl: number, bounce: C3): LookDef => ({ light, sky: { c, e }, fog, sat, bounce, sunAz, sunEl, near: 0.05, shadowMin: 6, cardGain: 1.03 });
const flat = (c: string) => [c, c, c, c, c], E = [0, 8, 19, 32, 50];
export const LOOKS: Record<Look, LookDef> = {
  gold: L(goldL, ["#ffdf8a", "#ffb872", "#f58aa0", "#8a7ae0", "#3f6ae0"], [0, 4, 11, 20, 36], 1.2, ["#ffc48c", 9, 130], 28, 26, [0.15, 0.08, 0.05]),
  stare: L(stareL, ["#d86a9a", "#9a4aa8", "#5f3aa4", "#3a2c8c", "#201c68"], [0, 4, 11, 20, 36], 1.2, ["#7a4aa8", 7, 90], 28, 30, [0.1, 0.03, 0.1]),
  truth: L(truthL, ["#fff0b0", "#ffd48a", "#ffb8a0", "#8fb8f0", "#4a90f0"], [0, 4, 11, 20, 36], 1.2, ["#ffd8a4", 10, 150], 40, 30, [0.14, 0.1, 0.06]),
  night: L(nightL, flat("#1c2c70"), E, 1.16, [nightL.fog, 12, 70], 40, 50, [0.08, 0.05, 0.1]),
  silver: L(silverL, flat("#3a62c0"), E, 1.14, [silverL.fog, 12, 70], 142, 46, [0.04, 0.08, 0.16]),
  brain: L(brainL, flat("#1d3568"), E, 1.15, [brainL.fog, 12, 80], 128, 46, [0.06, 0.07, 0.12]),
  show: L(showL, flat("#7a1f6a"), E, 1.18, [showL.fog, 12, 80], 70, 52, [0.14, 0.03, 0.1]),
  study: L(studyL, flat("#a8dcf4"), E, 1.16, [studyL.fog, 14, 90], 42, 52, [0.1, 0.09, 0.08]),
  dream: L(dreamL, flat("#7a4ab8"), E, 1.18, [dreamL.fog, 10, 50], 60, 52, [0.1, 0.04, 0.12]),
  pop: L(popL, flat("#ffd23c"), E, 1.16, [popL.fog, 20, 120], 50, 48, [0.1, 0.08, 0.08]),
};
