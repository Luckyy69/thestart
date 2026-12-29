// OWNER: lead. The per-look light rigs: low golden light over the fair, violet dusk in the stadium, rose-gold desert. The key light = a WORLD bearing (sunAz: deg toward the light, 90 = from + z, 0 = from + x) + an elevation.
import * as THREE from "three";
import { LIGHTS, LightPreset } from "../bridge/lights";
import { Look } from "./story";
type C3 = [number, number, number];
export type LookDef = { light: LightPreset; sky: { c: string[]; e: number[] }; fog: [string, number, number]; sat: number; bounce: C3; sunAz: number; sunEl: number; near: number; shadowMin: number; cardGain: number; pano: string[] };
/** unit vector TOWARD the key light */
export const keyDir = (L: { sunAz: number; sunEl: number }) => { const b = THREE.MathUtils.degToRad(L.sunAz), e = THREE.MathUtils.degToRad(L.sunEl); return new THREE.Vector3(Math.cos(b) * Math.cos(e), Math.sin(e), Math.sin(b) * Math.cos(e)); };
const mk = (o: Partial<LightPreset>): LightPreset => ({ ...LIGHTS.golden, term: 0.08, lambert: 0.12, sideK: 0.92, charGrad: 0.05, actorShadow: true, bias: -0.0005, normalBias: 0.025, ...o });
const fair = mk({ lit: [1.4, 1.12, 0.84], shade: [0.66, 0.6, 0.86], lift: [0.05, 0.04, 0.07], charTint: [1.05, 1.0, 0.95], charShade: 0.98, sunCol: "#ffe09a", fog: "#f0b080" });
const eve = mk({ lit: [1.0, 1.08, 1.32], shade: [0.46, 0.52, 0.96], lift: [0.03, 0.04, 0.1], charTint: [0.92, 0.97, 1.08], sunCol: "#c8d8ff", fog: "#5a78d0" });
const dusk = mk({ lit: [1.3, 1.02, 1.2], shade: [0.62, 0.44, 0.92], lift: [0.06, 0.03, 0.1], charTint: [1.03, 0.98, 1.02], sunCol: "#ffd0c0", fog: "#8a5ac8" });
const desert = mk({ lit: [1.46, 1.06, 0.84], shade: [0.82, 0.5, 0.74], lift: [0.07, 0.03, 0.05], charTint: [1.06, 0.99, 0.95], sunCol: "#ffd098", fog: "#ffa888" });
const mint = mk({ lit: [1.2, 1.2, 0.98], shade: [0.48, 0.6, 0.84], lift: [0.03, 0.05, 0.07], charTint: [1.01, 1.01, 0.98], sunCol: "#fff4c0", fog: "#58c0b8" });
const E = [-8, 1, 9, 20, 42], L = (light: LightPreset, c: string, sat: number, near: number, far: number, sunAz: number, sunEl: number, bounce: C3, min = 6): LookDef => ({ light, sky: { c: [c, c, c, c, c], e: E }, fog: [light.fog, near, far], sat, bounce, sunAz, sunEl, near: 0.02, shadowMin: min, cardGain: 1.03, pano: [] });
export const LOOKS: Record<Look, LookDef> = {
  fair: L(fair, "#f0a060", 1.16, 14, 120, 128, 28, [0.1, 0.08, 0.05]), eve: L(eve, "#3a50a8", 1.12, 14, 120, 40, 34, [0.05, 0.07, 0.14]), dusk: L(dusk, "#4a2a90", 1.14, 14, 120, 128, 34, [0.1, 0.06, 0.12]), desert: L(desert, "#f08a78", 1.16, 14, 120, 140, 24, [0.13, 0.08, 0.06]), mint: L(mint, "#2a9aa0", 1.14, 14, 120, 40, 32, [0.06, 0.1, 0.08]), box: L(dusk, "#2a1c60", 1.14, 14, 120, 140, 30, [0.1, 0.06, 0.12]),
};
