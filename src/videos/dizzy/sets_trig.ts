// OWNER: agent a (sets). (headrush's, keyed to dizzy's looks as a FIRST PASS: ear = headrush body, panic = turbo, calm =
// a softened body: retune.) The BODY CITY's own light rig (sets_kit imat) shared by the tower sections (pool / heart / neck)
// and BRAIN HQ: one rig per look (body / dim / turbo), blended through the LOOK_RAMPS (sets_layout rigAt). The world
// sun reaches every surface (uOpen: the tower is an open dollhouse) and is shadowed by the world shadow map (decks,
// slabs and props cast long blue-shaded bands onto the back wall); ambient = plum shade from above / warm bounce from
// below; every level lights itself with its own lamps (up to 12 point lights per section).
import * as THREE from "three";
import { Look, V3 as P3 } from "./story";
import { C3, LSet, LDef, setLights, setAperture, Aperture, V3 as v3 } from "./sets_kit";
import { worldSun, rigAt } from "./sets_layout";

export type TRig = {
  au: C3; ad: C3; sun: C3;
  /** warm lamp colour (point lights + porthole glows), already scaled by the look */
  lamp: C3;
  /** emissive scale (portholes, neon, lamp shades) */
  em: number;
  /** a cool spill from the front */
  fill: C3;
  /** red alarm pulse tint added to lamps (turbo) */
  alarm: number;
};
const Z3: C3 = [0, 0, 0];
const T0: TRig = { au: Z3, ad: Z3, sun: Z3, lamp: Z3, em: 1, fill: Z3, alarm: 0 };
export const TRIGS: Partial<Record<Look, TRig>> = {
  // inside BEAN's ear + BRAIN HQ: a warm low peach key raking in from the left, pearly lilac-blue shade, rosy bounce, honey lamps
  ear: { ...T0, au: [0.28, 0.3, 0.7], ad: [0.15, 0.1, 0.18], sun: [0.88, 0.48, 0.17], lamp: [0.8, 0.55, 0.34], em: 1, fill: [0.13, 0.13, 0.3] },
  // "who do I believe?!": a hot magenta-red alarm key, deep violet shade, red lamps (faces stay readable)
  panic: { ...T0, au: [0.3, 0.07, 0.26], ad: [0.26, 0.05, 0.12], sun: [2.0, 0.55, 0.7], lamp: [1.5, 0.3, 0.32], em: 1.15, fill: [0.26, 0.05, 0.16], alarm: 1 },
  // the dancer's HQ: a soft lavender evening, a warm tea lamp (crisp, not dim)
  calm: { ...T0, au: [0.28, 0.26, 0.52], ad: [0.15, 0.12, 0.2], sun: [0.9, 0.75, 0.9], lamp: [1.1, 0.72, 0.5], em: 0.95, fill: [0.14, 0.12, 0.3] },
  // THE TURN: the ballet stage: a warm low amber key from upstage-left, a DEEP COOL BLUE wash + ambient, a warm house spill
  stage: { ...T0, au: [0.12, 0.2, 0.55], ad: [0.06, 0.08, 0.24], sun: [2.6, 1.45, 0.5], lamp: [1.0, 0.7, 0.42], em: 1, fill: [0.08, 0.15, 0.36] },
};
export const trigAt = (id: number, f: number): TRig => rigAt(TRIGS as Record<string, TRig>, id, f) as TRig ?? (TRIGS.ear as TRig);

/** per-frame uniforms for one section's LSet: sun, ambient, AO box (local to the tower), aperture off, + its point lights */
export const feedRig = (S: LSet, id: number, rg: TRig, t: number, o: P3, lo: P3, hi: P3, lights: LDef[], ao = 0.5, ap: Aperture[] = []) => {
  const sun = worldSun(id);
  S.u.uMapK.value = 1; S.u.uOpen.value = ap.length ? 0 : 1; S.u.uTT.value = t; S.u.uFogCap.value = 0.5; S.u.uSpSh.value = 0; S.u.uDK.value = 0;
  (S.u.uSD.value as THREE.Vector3).copy(sun); (S.u.uSC.value as THREE.Vector3).set(...rg.sun);
  setAperture(S, 0, ap[0] ?? null); setAperture(S, 1, ap[1] ?? null);
  (S.u.uLf.value as THREE.Vector3[]).forEach((L) => L.set(0, 0, 0));
  for (let i = 0; i < 8; i++) (S.u.uBl.value as number[])[i] = 0;
  (S.u.uO.value as THREE.Vector3).set(...o);
  (S.u.uBA0.value as THREE.Vector3).set(...lo); (S.u.uBA1.value as THREE.Vector3).set(...hi);
  (S.u.uBB0.value as THREE.Vector3).set(0, 0, 0); (S.u.uBB1.value as THREE.Vector3).set(0, 0, 0);
  S.u.uAO.value = ao;
  (S.u.uSpC.value as THREE.Vector3).set(0, 0, 0);
  setLights(S, lights, rg.au, rg.ad);
};
export const lamp = (p: [number, number, number], rg: TRig, k: number, r: number, tint: C3 = [1, 1, 1]): LDef => ({ p: v3(...p), c: [rg.lamp[0] * k * tint[0], rg.lamp[1] * k * tint[1], rg.lamp[2] * k * tint[2]], r });
export const cl = (x: number, a = 0, b = 1) => Math.max(a, Math.min(b, x));
