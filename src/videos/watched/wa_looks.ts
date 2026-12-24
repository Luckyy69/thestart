// OWNER: lead. The per-look light rigs (rich + saturated, a clear dark / light pattern). The key light = a WORLD bearing (sunAz: deg toward the light, 90 = from the lens side (+z), 0 = from the screen-right, -90 = from BEHIND the set) + an elevation.
//   gold = the low afternoon sun from behind the open side: long shadows run over the ring to the lens.   violet = the lamps of the ring after the lid has shut.   full = every lamp at once.   pitch = a bright toy noon.   cock / alarm = inside the head.
import * as THREE from "three";
import { LIGHTS, LightPreset } from "../bridge/lights";
import { Look } from "./story";
type C3 = [number, number, number];
export type LookDef = { light: LightPreset; sky: { c: string[]; e: number[] }; fog: [string, number, number]; sat: number; bounce: C3; sunAz: number; sunEl: number; near: number; shadowMin: number; cardGain: number; pano: string[] };
/** unit vector TOWARD the key light */
export const keyDir = (L: { sunAz: number; sunEl: number }) => { const b = THREE.MathUtils.degToRad(L.sunAz), e = THREE.MathUtils.degToRad(L.sunEl); return new THREE.Vector3(Math.cos(b) * Math.cos(e), Math.sin(e), Math.sin(b) * Math.cos(e)); };
const mk = (o: Partial<LightPreset>): LightPreset => ({ ...LIGHTS.golden, term: 0.1, lambert: 0.35, sideK: 0.9, charGrad: 0.05, actorShadow: true, bias: -0.0005, normalBias: 0.025, ...o });
const goldL = mk({ lit: [1.8, 1.24, 0.68], shade: [0.62, 0.42, 0.72], lift: [0.07, 0.04, 0.07], charTint: [1.07, 0.97, 0.88], sideTint: [1.0, 0.9, 0.94], charShade: 0.95, sunCol: "#ffc860", sunI: 3, sky: "#ffd8a8", ground: "#ff9a4a", hemiI: 1, fog: "#ffb060", term: 0.06, lambert: 0.14 });
const violetL = mk({ lit: [1.16, 0.92, 1.04], shade: [0.42, 0.34, 0.86], lift: [0.04, 0.03, 0.1], charTint: [1.02, 0.96, 0.98], sideTint: [0.95, 0.9, 1.05], charShade: 0.94, sunCol: "#ffc8c0", sunI: 2.7, sky: "#a890ff", ground: "#e07a6a", hemiI: 0.9, fog: "#2a1a6a" });
const fullL = mk({ ...violetL, lit: [1.52, 1.16, 0.96], shade: [0.6, 0.44, 0.84], sky: "#c8a8ff" });
const pitchL = mk({ lit: [1.46, 1.36, 1.16], shade: [0.56, 0.62, 0.96], lift: [0.05, 0.05, 0.08], charTint: [1.03, 1.0, 0.97], sideTint: [0.95, 0.96, 1.04], charShade: 0.95, sunCol: "#fff0d0", sunI: 3, sky: "#c8f0ff", ground: "#c8ffa0", hemiI: 1, fog: "#a8e8ff" });
const cockL = mk({ lit: [1.36, 1.26, 1.16], shade: [0.48, 0.5, 0.94], lift: [0.05, 0.04, 0.09], charTint: [1.03, 0.99, 0.98], sideTint: [0.95, 0.94, 1.04], charShade: 0.94, sunCol: "#fff0d8", sunI: 2.8, sky: "#b8d8ff", ground: "#c88aff", hemiI: 0.95, fog: "#1f2a7a" });
const alarmL = mk({ ...cockL, lit: [1.62, 0.98, 0.78], shade: [0.66, 0.3, 0.6], charTint: [1.08, 0.93, 0.88], sky: "#ffb09a", ground: "#ff6a5a" });
const L = (light: LightPreset, c: string[], e: number[], sat: number, fog: [string, number, number], sunAz: number, sunEl: number, bounce: C3, pano: string[]): LookDef => ({ light, sky: { c, e }, fog, sat, bounce, sunAz, sunEl, near: 0.05, shadowMin: 6, cardGain: 1.03, pano });
const E = [-8, 2, 9, 18, 34], GS = ["#ffd45a", "#ffc04a", "#ffa448", "#ff8450", "#f0688a"], VS = ["#3a2a90", "#332488", "#2a1e7c", "#221870", "#1a1260"], DS = ["#e8fbff", "#c4f2ff", "#8ee0ff", "#5cc8fc", "#38aaf4"], NP: string[] = [];
const flat = (c: string) => [c, c, c, c, c];
export const LOOKS: Record<Look, LookDef> = {
  gold: L(goldL, GS, E, 1.2, ["#ffb060", 16, 90], -68, 17, [0.22, 0.12, 0.05], NP),
  violet: L(violetL, VS, E, 1.18, ["#2a1a6a", 12, 60], 60, 48, [0.1, 0.05, 0.1], NP),
  full: L(fullL, VS, E, 1.2, ["#5a2a8a", 16, 90], 60, 48, [0.16, 0.08, 0.1], NP),
  pitch: L(pitchL, DS, E, 1.18, ["#a8e8ff", 24, 120], 48, 46, [0.09, 0.1, 0.06], NP),
  cock: L(cockL, flat("#1f2a7a"), E, 1.18, ["#1f2a7a", 14, 80], 54, 50, [0.08, 0.06, 0.1], NP),
  alarm: L(alarmL, flat("#5a1f4a"), E, 1.2, ["#5a1f4a", 14, 80], 54, 50, [0.18, 0.05, 0.05], NP),
};
