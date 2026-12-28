// OWNER: lead. The per-look light rigs. The key light = a WORLD bearing (sunAz: deg toward the light, 90 = from + z, 0 = from + x) + an elevation. gold = the low sun on the quay; early = an hour before, blue; blaze = the great moment on the bridge;
//   club / vip / alarm = inside the head: plum and coral; store, museum = warm rooms; wide = calm morning.
import * as THREE from "three";
import { LIGHTS, LightPreset } from "../bridge/lights";
import { Look } from "./story";
type C3 = [number, number, number];
export type LookDef = { light: LightPreset; sky: { c: string[]; e: number[] }; fog: [string, number, number]; sat: number; bounce: C3; sunAz: number; sunEl: number; near: number; shadowMin: number; cardGain: number; pano: string[] };
/** unit vector TOWARD the key light */
export const keyDir = (L: { sunAz: number; sunEl: number }) => { const b = THREE.MathUtils.degToRad(L.sunAz), e = THREE.MathUtils.degToRad(L.sunEl); return new THREE.Vector3(Math.cos(b) * Math.cos(e), Math.sin(e), Math.sin(b) * Math.cos(e)); };
const mk = (o: Partial<LightPreset>): LightPreset => ({ ...LIGHTS.golden, term: 0.08, lambert: 0.12, sideK: 0.92, charGrad: 0.05, actorShadow: true, bias: -0.0005, normalBias: 0.025, ...o });
const goldL = mk({ lit: [1.42, 1.12, 0.86], shade: [0.62, 0.52, 0.92], lift: [0.04, 0.03, 0.08], charTint: [1.05, 1.0, 0.95], charShade: 0.98, sunCol: "#ffdca0", fog: "#ffd0a0" });
const earlyL = mk({ lit: [0.86, 0.94, 1.2], shade: [0.46, 0.48, 0.96], lift: [0.02, 0.03, 0.1], charTint: [0.96, 0.98, 1.05], sunCol: "#dce8ff", fog: "#a0b8f0" });
const blazeL = mk({ ...goldL, lit: [1.46, 1.08, 0.78], shade: [0.62, 0.46, 0.9], charTint: [1.06, 0.99, 0.92] });
const clubL = mk({ lit: [1.2, 0.86, 1.16], shade: [0.52, 0.34, 0.86], lift: [0.05, 0.02, 0.1], charTint: [1.03, 0.98, 1.0], sunCol: "#ffe0ff", fog: "#5a2a80" });
const vipL = mk({ lit: [1.4, 0.98, 0.98], shade: [0.62, 0.36, 0.82], lift: [0.06, 0.02, 0.08], charTint: [1.05, 1.0, 0.96], sunCol: "#fff0d0", fog: "#6a2a80" });
const E = [-8, 1, 9, 20, 42], L = (light: LightPreset, c: string, sat: number, near: number, far: number, sunAz: number, sunEl: number, bounce: C3, min = 6): LookDef => ({ light, sky: { c: [c, c, c, c, c], e: E }, fog: [light.fog, near, far], sat, bounce, sunAz, sunEl, near: 0.02, shadowMin: min, cardGain: 1.03, pano: [] });
export const LOOKS: Record<Look, LookDef> = {
  gold: L(goldL, "#8accf0", 1.18, 14, 70, 142, 27, [0.1, 0.08, 0.08]), early: L(earlyL, "#7a9ae0", 1.12, 14, 70, 60, 30, [0.05, 0.06, 0.12]), blaze: L(blazeL, "#8accf0", 1.2, 14, 70, 140, 24, [0.12, 0.08, 0.07]), quay: L(goldL, "#8accf0", 1.18, 14, 70, 46, 28, [0.1, 0.08, 0.08]),
  museum: L(vipL, "#5a2a4a", 1.16, 14, 60, 130, 44, [0.1, 0.06, 0.06]), club: L(clubL, "#3a1a5a", 1.2, 14, 60, 128, 42, [0.1, 0.05, 0.12]), vip: L(vipL, "#3a1a5a", 1.2, 14, 60, 118, 46, [0.12, 0.06, 0.1]), alarm: L(vipL, "#5a1a4a", 1.22, 14, 60, 60, 40, [0.14, 0.05, 0.08]),
  store: L(goldL, "#ffc090", 1.18, 14, 60, 138, 36, [0.11, 0.08, 0.07]), wide: L(goldL, "#8accf0", 1.16, 16, 80, 146, 24, [0.1, 0.08, 0.08], 9),
};
