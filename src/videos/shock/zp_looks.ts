// OWNER: lead. The per-look light rigs (rich + saturated, a clear dark / light pattern). The key light = a WORLD bearing (sunAz: deg toward the light, 90 = from + z, 0 = from + x) + an elevation.
//   gold = the low sun in the grand hall; late = the same, deeper; monster + violet = what the door saw; cold = the snow town; leap = the big moment; rose = peace; town = the storm.
import * as THREE from "three";
import { LIGHTS, LightPreset } from "../bridge/lights";
import { Look } from "./story";
type C3 = [number, number, number];
export type LookDef = { light: LightPreset; sky: { c: string[]; e: number[] }; fog: [string, number, number]; sat: number; bounce: C3; sunAz: number; sunEl: number; near: number; shadowMin: number; cardGain: number; pano: string[] };
/** unit vector TOWARD the key light */
export const keyDir = (L: { sunAz: number; sunEl: number }) => { const b = THREE.MathUtils.degToRad(L.sunAz), e = THREE.MathUtils.degToRad(L.sunEl); return new THREE.Vector3(Math.cos(b) * Math.cos(e), Math.sin(e), Math.sin(b) * Math.cos(e)); };
const mk = (o: Partial<LightPreset>): LightPreset => ({ ...LIGHTS.golden, term: 0.08, lambert: 0.12, sideK: 0.92, charGrad: 0.05, actorShadow: true, bias: -0.0005, normalBias: 0.025, ...o });
const goldL = mk({ lit: [1.46, 1.12, 0.8], shade: [0.78, 0.5, 0.74], lift: [0.05, 0.03, 0.06], charTint: [1.05, 1.0, 0.94], charShade: 0.98, sunCol: "#ffd89a", fog: "#ffb870" });
const lateL = mk({ ...goldL, lit: [1.44, 0.98, 0.66], shade: [0.68, 0.4, 0.74], charTint: [1.05, 0.97, 0.9] });
const monL = mk({ lit: [1.02, 0.66, 1.3], shade: [0.44, 0.26, 0.82], lift: [0.05, 0.01, 0.1], charTint: [1.04, 0.98, 0.98], sunCol: "#ffd8ff", fog: "#4a1c80" });
const vioL = mk({ lit: [1.14, 0.84, 1.28], shade: [0.54, 0.36, 0.9], lift: [0.05, 0.02, 0.1], charTint: [1.02, 0.98, 1.0], sunCol: "#ffe0ff", fog: "#8a4ab0" });
const voltL = mk({ lit: [1.4, 1.02, 1.0], shade: [0.68, 0.4, 0.86], lift: [0.06, 0.02, 0.08], charTint: [1.04, 1.0, 0.96], sunCol: "#fff0c0", fog: "#6a2a9a" });
const coldL = mk({ lit: [1.0, 1.08, 1.32], shade: [0.5, 0.56, 1.08], lift: [0.02, 0.04, 0.12], charTint: [0.98, 1.0, 1.03], sunCol: "#e8f0ff", fog: "#8ab0f0" });
const roseL = mk({ ...goldL, lit: [1.42, 1.02, 0.94], shade: [0.8, 0.5, 0.78] });
const E = [-8, 1, 9, 20, 42], L = (light: LightPreset, c: string, sat: number, near: number, far: number, sunAz: number, sunEl: number, bounce: C3, min = 6): LookDef => ({ light, sky: { c: [c, c, c, c, c], e: E }, fog: [light.fog, near, far], sat, bounce, sunAz, sunEl, near: 0.02, shadowMin: min, cardGain: 1.03, pano: [] });
export const LOOKS: Record<Look, LookDef> = {
  gold: L(goldL, "#ffb870", 1.18, 14, 60, 142, 26, [0.11, 0.08, 0.06]), late: L(lateL, "#ff9a5a", 1.2, 14, 60, 150, 20, [0.11, 0.06, 0.06]), monster: L(monL, "#4a1c80", 1.2, 7, 26, 80, 30, [0.1, 0.04, 0.12]), violet: L(vioL, "#8a4ab0", 1.18, 14, 60, 52, 30, [0.08, 0.05, 0.1]),
  hall: L(goldL, "#ffb870", 1.18, 14, 60, 132, 30, [0.11, 0.08, 0.06]), tuft: L(lateL, "#ffa860", 1.18, 10, 60, 130, 34, [0.12, 0.08, 0.06]), volt: L(voltL, "#6a2a9a", 1.2, 14, 60, 105, 46, [0.1, 0.06, 0.1]), cold: L(coldL, "#8ab0f0", 1.18, 14, 60, 140, 34, [0.05, 0.07, 0.14]),
  win: L(goldL, "#ffb870", 1.18, 14, 60, 140, 34, [0.1, 0.08, 0.08]), leap: L(voltL, "#5a249a", 1.2, 14, 60, 110, 40, [0.1, 0.05, 0.1]), rose: L(roseL, "#ffb0a0", 1.18, 14, 60, 142, 28, [0.11, 0.08, 0.08]), town: L(voltL, "#a84ab4", 1.2, 20, 200, 60, 22, [0.12, 0.07, 0.1], 8),
};
