// OWNER: lead. The per-look light rigs: CORAL HEAT against ICE BLUE. The key light = a WORLD bearing (sunAz: deg toward the light, 90 = from + z, 0 = from + x) + an elevation. The walls, the wood and the linen are pale: the light paints them.
import * as THREE from "three";
import { LIGHTS, LightPreset } from "../bridge/lights";
import { Look } from "./story";
type C3 = [number, number, number];
export type LookDef = { light: LightPreset; sky: { c: string[]; e: number[] }; fog: [string, number, number]; sat: number; bounce: C3; sunAz: number; sunEl: number; near: number; shadowMin: number; cardGain: number; pano: string[] };
/** unit vector TOWARD the key light */
export const keyDir = (L: { sunAz: number; sunEl: number }) => { const b = THREE.MathUtils.degToRad(L.sunAz), e = THREE.MathUtils.degToRad(L.sunEl); return new THREE.Vector3(Math.cos(b) * Math.cos(e), Math.sin(e), Math.sin(b) * Math.cos(e)); };
const mk = (o: Partial<LightPreset>): LightPreset => ({ ...LIGHTS.golden, term: 0.08, lambert: 0.12, sideK: 0.92, charGrad: 0.05, actorShadow: true, bias: -0.0005, normalBias: 0.025, ...o });
const hotL = mk({ lit: [1.5, 0.92, 0.74], shade: [0.94, 0.42, 0.5], lift: [0.08, 0.02, 0.05], charTint: [1.07, 0.96, 0.9], charShade: 0.97, sunCol: "#ffc89a", fog: "#ff8a6a" });
const coldL = mk({ lit: [0.86, 1.12, 1.42], shade: [0.42, 0.62, 1.12], lift: [0.02, 0.05, 0.12], charTint: [0.97, 1.0, 1.05], charShade: 0.97, sunCol: "#dff2ff", fog: "#8ac8ff" });
const auroraL = mk({ ...coldL, lit: [0.82, 1.14, 1.34], shade: [0.42, 0.56, 1.1], sunCol: "#d8fff2" });
const lampL = mk({ lit: [1.3, 1.0, 0.86], shade: [0.5, 0.42, 0.88], lift: [0.04, 0.03, 0.1], charTint: [1.05, 0.99, 0.92], sunCol: "#ffe0a8", fog: "#5a4a9e" });
const moonL = mk({ lit: [0.74, 0.92, 1.42], shade: [0.42, 0.48, 1.02], lift: [0.03, 0.04, 0.13], charTint: [0.95, 0.98, 1.05], charShade: 0.96, sunCol: "#c8d8ff", fog: "#4a5cc0" });
const heaterL = mk({ ...moonL, lit: [1.22, 0.92, 0.98], shade: [0.6, 0.42, 0.88], charTint: [1.05, 0.97, 0.92] });
const snowL = mk({ lit: [1.0, 1.1, 1.24], shade: [0.5, 0.66, 1.12], lift: [0.03, 0.05, 0.12], charTint: [1.0, 1.0, 1.02], sunCol: "#fff6e8", fog: "#7ab8f6" });
const snowNightL = mk({ ...snowL, lit: [0.66, 0.84, 1.3], shade: [0.38, 0.5, 1.06], charTint: [0.94, 0.98, 1.05], fog: "#4a78d8" });
const ctrlL = mk({ lit: [1.24, 1.08, 0.96], shade: [0.44, 0.5, 0.74], lift: [0.03, 0.04, 0.08], charTint: [1.03, 1.0, 0.96], sunCol: "#fff0d0", fog: "#0e4a5a" });
const ctrlOffL = mk({ ...ctrlL, lit: [0.6, 0.72, 1.06], shade: [0.3, 0.36, 0.72], charTint: [0.94, 0.97, 1.04] });
const E = [-8, 4, 12, 22, 40], L = (light: LightPreset, c: string[], sat: number, near: number, far: number, sunAz: number, sunEl: number, bounce: C3, min = 6): LookDef => ({ light, sky: { c, e: E }, fog: [light.fog, near, far], sat, bounce, sunAz, sunEl, near: 0.05, shadowMin: min, cardGain: 1.03, pano: [] });
const HOTS = ["#ff9a5e", "#ff855c", "#ff6f5e", "#f2566a", "#c93a72"], ICES = ["#d2f4ff", "#a6e0ff", "#7cc4ff", "#5a9ef8", "#4a7cec"], NIGHTS = ["#5a78e0", "#4c66d0", "#4054ba", "#34429e", "#2a3486"];
export const LOOKS: Record<Look, LookDef> = {
  hot: L(hotL, HOTS, 1.14, 14, 70, 118, 48, [0.14, 0.05, 0.05]), cold: L(coldL, ICES, 1.12, 14, 70, 118, 48, [0.05, 0.08, 0.13]), aurora: L(auroraL, ICES, 1.14, 14, 70, 118, 48, [0.05, 0.1, 0.12]),
  lamp: L(lampL, NIGHTS, 1.16, 14, 70, 62, 46, [0.1, 0.07, 0.08]), moon: L(moonL, NIGHTS, 1.14, 14, 70, 118, 48, [0.05, 0.06, 0.13]), heater: L(heaterL, NIGHTS, 1.16, 14, 70, 118, 48, [0.12, 0.06, 0.09]),
  snow: L(snowL, ICES, 1.12, 10, 60, 118, 46, [0.05, 0.08, 0.13]), raft: L(snowL, ICES, 1.12, 9, 44, 118, 46, [0.05, 0.08, 0.13]), snowNight: L(snowNightL, NIGHTS, 1.12, 10, 60, 118, 46, [0.04, 0.06, 0.13]),
  ctrl: L(ctrlL, Array(5).fill("#0e4a5a"), 1.16, 14, 60, 118, 50, [0.08, 0.07, 0.06]), ctrlOff: L(ctrlOffL, Array(5).fill("#0a2a4a"), 1.12, 14, 60, 118, 50, [0.04, 0.05, 0.1]),
};
