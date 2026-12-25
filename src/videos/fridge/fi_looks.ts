// OWNER: lead. The per-look light rigs (rich + saturated, a clear dark / light pattern). The key light = a WORLD bearing (sunAz: deg toward the light, 90 = from + z, 0 = from + x) + an elevation.
//   night = the midnight kitchen, blue but bright; lit = the open fridge pours warm gold; innDark / inn / party = inside the fridge; pov = out of it; dream; arch / archGold; show / showGold; bed / bedLit; studio.
import * as THREE from "three";
import { LIGHTS, LightPreset } from "../bridge/lights";
import { Look } from "./story";
type C3 = [number, number, number];
export type LookDef = { light: LightPreset; sky: { c: string[]; e: number[] }; fog: [string, number, number]; sat: number; bounce: C3; sunAz: number; sunEl: number; near: number; shadowMin: number; cardGain: number; pano: string[] };
/** unit vector TOWARD the key light */
export const keyDir = (L: { sunAz: number; sunEl: number }) => { const b = THREE.MathUtils.degToRad(L.sunAz), e = THREE.MathUtils.degToRad(L.sunEl); return new THREE.Vector3(Math.cos(b) * Math.cos(e), Math.sin(e), Math.sin(b) * Math.cos(e)); };
const mk = (o: Partial<LightPreset>): LightPreset => ({ ...LIGHTS.golden, term: 0.08, lambert: 0.12, sideK: 0.92, charGrad: 0.05, actorShadow: true, bias: -0.0005, normalBias: 0.025, ...o });
const nightL = mk({ lit: [0.62, 0.78, 1.36], shade: [0.34, 0.4, 0.92], lift: [0.02, 0.03, 0.12], charTint: [0.92, 0.95, 1.06], sideTint: [0.9, 0.94, 1.08], charShade: 0.95, sunCol: "#b8c8ff", fog: "#33459e" });
const litL = mk({ lit: [1.42, 1.04, 0.72], shade: [0.62, 0.46, 0.76], lift: [0.05, 0.03, 0.09], charTint: [1.06, 0.99, 0.9], charShade: 0.97, sunCol: "#ffd890", fog: "#5a4a9e" });
const innDarkL = mk({ ...nightL, lit: [0.62, 0.8, 1.4], shade: [0.36, 0.46, 1.0], charTint: [0.94, 0.97, 1.05] });
const innL = mk({ lit: [1.3, 1.12, 0.92], shade: [0.82, 0.74, 0.86], lift: [0.03, 0.03, 0.05], charTint: [1.04, 1.0, 0.95], sunCol: "#fff0d0", fog: "#b8d8f8" });
const partyL = mk({ lit: [1.36, 1.0, 1.42], shade: [0.62, 0.4, 0.98], lift: [0.06, 0.02, 0.12], charTint: [1.03, 0.97, 1.02], sunCol: "#ffd8f0", fog: "#5a2aa8" });
const povL = mk({ ...litL, lit: [1.2, 0.98, 0.84], shade: [0.46, 0.42, 0.86] });
const dreamL = mk({ lit: [1.36, 1.1, 0.98], shade: [0.62, 0.42, 0.76], lift: [0.05, 0.02, 0.07], charTint: [1.05, 0.98, 0.97], sunCol: "#ffe8c8", fog: "#e85a9a" });
const archL = mk({ lit: [1.0, 0.92, 1.2], shade: [0.46, 0.38, 0.84], lift: [0.03, 0.02, 0.1], charTint: [1.0, 0.97, 1.02], sunCol: "#e8e0ff", fog: "#38206e" });
const archGoldL = mk({ lit: [1.5, 1.1, 0.72], shade: [0.62, 0.42, 0.66], lift: [0.06, 0.03, 0.08], charTint: [1.07, 0.99, 0.9], sunCol: "#ffd88a", fog: "#6a3a6e" });
const showL = mk({ lit: [1.36, 1.14, 1.12], shade: [0.54, 0.4, 0.9], lift: [0.04, 0.02, 0.1], charTint: [1.03, 0.98, 1.0], sunCol: "#fff0e0", fog: "#3a1a7e" });
const showGoldL = mk({ ...showL, lit: [1.5, 1.14, 0.8], shade: [0.6, 0.42, 0.78], charTint: [1.06, 0.99, 0.91] });
const bedL = mk({ ...nightL, lit: [0.56, 0.68, 1.26], shade: [0.32, 0.36, 0.86], fog: "#2e429e" });
const bedLitL = mk({ ...nightL, lit: [0.66, 0.86, 1.36], shade: [0.36, 0.44, 0.96], charTint: [0.94, 0.99, 1.05], fog: "#2e429e" });
const studioL = mk({ lit: [1.42, 1.08, 1.16], shade: [0.6, 0.38, 0.92], lift: [0.06, 0.02, 0.1], charTint: [1.04, 0.98, 1.0], sunCol: "#ffe8f0", fog: "#8a3aa8" });
const E = [-8, 4, 12, 22, 40], flat = (c: string) => [c, c, c, c, c], L = (light: LightPreset, c: string, sat: number, near: number, far: number, sunAz: number, sunEl: number, bounce: C3, min = 6): LookDef => ({ light, sky: { c: flat(c), e: E }, fog: [light.fog, near, far], sat, bounce, sunAz, sunEl, near: 0.05, shadowMin: min, cardGain: 1.03, pano: [] });
export const LOOKS: Record<Look, LookDef> = {
  night: L(nightL, "#26347e", 1.16, 12, 60, 128, 46, [0.04, 0.05, 0.12]), lit: L(litL, "#3a3a8e", 1.2, 12, 60, 128, 46, [0.1, 0.07, 0.07]),
  innDark: L(innDarkL, "#26347e", 1.16, 14, 60, 112, 52, [0.04, 0.05, 0.12]), inn: L(innL, "#b8d8f8", 1.16, 14, 60, 112, 52, [0.08, 0.07, 0.07]), party: L(partyL, "#5a2aa8", 1.22, 14, 60, 112, 52, [0.1, 0.05, 0.12]),
  pov: L(povL, "#33459e", 1.18, 10, 50, 100, 44, [0.09, 0.07, 0.08]), dream: L(dreamL, "#ff9ab0", 1.18, 16, 60, 122, 46, [0.1, 0.06, 0.08]), arch: L(archL, "#38206e", 1.18, 12, 60, 122, 48, [0.06, 0.05, 0.1]), archGold: L(archGoldL, "#5a2a6e", 1.2, 12, 60, 122, 48, [0.12, 0.08, 0.06]),
  show: L(showL, "#3a1a7e", 1.18, 14, 60, 118, 46, [0.08, 0.06, 0.12]), showGold: L(showGoldL, "#3a1a7e", 1.2, 14, 60, 118, 46, [0.12, 0.08, 0.08]), bed: L(bedL, "#26347e", 1.14, 12, 60, 128, 46, [0.04, 0.05, 0.12]), bedLit: L(bedLitL, "#26347e", 1.16, 12, 60, 128, 46, [0.05, 0.07, 0.13]), studio: L(studioL, "#6a2a9e", 1.2, 12, 60, 118, 46, [0.1, 0.06, 0.1]),
};
