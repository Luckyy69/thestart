// OWNER: agent a (sets). "Red Alert": every place's OWN light rig (sets_kit imat on an LSet), one rig per LOOK, blended through
// the LOOK_RAMPS exactly like world.lookAt (sets_layout rigAt). RULE 3: a low sun reaches a surface only through the window
// apertures (analytic: bays, piers, glazing bars) and reads the world shadow map there (uMapK 1: chairs, the cast, the
// proscenium throw LONG shadows), the shade is BLUE (au from above), the bounce warm (ad from below), lamps are warm.
//   hall  : the golden school hall: a honey low sun through the tall right-wall windows, blue shade, warm footlights + spot
//   peak  : the pop-art meme: a hot warm-white key, the hall drops into magenta-navy
//   study : the naturalist's study: a deep amber sun through the window behind-left, plum-brown shade, the oil lamp
//   head  : Brain HQ + the cheek room: cosy honey lamps, lilac shade, a warm fleshy bounce
//   alarm : RED ALERT: red lamps, deep plum shade (faces stay readable: the cast is lit by world.ts, not this rig)
//   dusk  : the blue after-school corridor: deep blue shade, ONE low warm sun streak from the far window
//   glow  : "Turn red.": warm red-gold (as if BEAN's glow lit the corridor)
import * as THREE from "three";
import { Look, V3 as P3 } from "./story";
import { C3, LSet, LDef, setLights, setAperture, Aperture, V3 as v3 } from "./sets_kit";
import { worldSun, rigAt } from "./sets_layout";

export type TRig = {
  au: C3; ad: C3; sun: C3;
  /** warm lamp colour (point lights), scaled by the look */
  lamp: C3;
  /** emissive scale (window views, lamp bulbs, signs) */
  em: number;
  /** a cool fill from the camera side */
  fill: C3;
  /** 0..1 the RED ALERT tint */
  alarm: number;
  /** the stage follow-spot colour x strength (hall) */
  spot: C3;
  /** the window view's tint (what you see outside) */
  view: C3;
};
const Z3: C3 = [0, 0, 0];
const T0: TRig = { au: Z3, ad: Z3, sun: Z3, lamp: Z3, em: 1, fill: Z3, alarm: 0, spot: Z3, view: [1, 1, 1] };
export const TRIGS: Partial<Record<Look, TRig>> = {
  hall: { ...T0, au: [0.2, 0.27, 0.56], ad: [0.2, 0.14, 0.1], sun: [3.4, 2.2, 1.05], lamp: [0.95, 0.66, 0.36], em: 1, fill: [0.16, 0.17, 0.3], spot: [0.95, 0.78, 0.55], view: [1.05, 1.0, 0.95] },
  peak: { ...T0, au: [0.2, 0.06, 0.4], ad: [0.36, 0.08, 0.26], sun: [4.6, 3.2, 1.5], lamp: [1.3, 0.55, 0.42], em: 1.15, fill: [0.36, 0.08, 0.42], spot: [1.6, 1.15, 0.7], view: [1.2, 0.9, 1.0] },
  study: { ...T0, au: [0.34, 0.3, 0.54], ad: [0.3, 0.18, 0.12], sun: [3.8, 2.3, 1.0], lamp: [1.25, 0.82, 0.4], em: 1, fill: [0.15, 0.13, 0.24], view: [1.05, 0.95, 0.85] },
  head: { ...T0, au: [0.34, 0.31, 0.58], ad: [0.28, 0.17, 0.15], sun: [0.45, 0.32, 0.18], lamp: [1.0, 0.7, 0.42], em: 1, fill: [0.16, 0.14, 0.28] },
  alarm: { ...T0, au: [0.36, 0.1, 0.26], ad: [0.32, 0.06, 0.1], sun: [0.8, 0.18, 0.18], lamp: [1.55, 0.28, 0.26], em: 1.15, fill: [0.28, 0.05, 0.14], alarm: 1 },
  dusk: { ...T0, au: [0.13, 0.19, 0.46], ad: [0.06, 0.08, 0.17], sun: [4.2, 2.2, 0.9], lamp: [0.5, 0.42, 0.34], em: 1, fill: [0.08, 0.12, 0.28], view: [1, 1, 1] },
  glow: { ...T0, au: [0.42, 0.25, 0.22], ad: [0.36, 0.17, 0.1], sun: [5.4, 2.7, 1.15], lamp: [1.3, 0.72, 0.4], em: 1.15, fill: [0.34, 0.16, 0.12], view: [1.15, 0.9, 0.8] },
};
export const trigAt = (id: number, f: number, fallback: Look): TRig => (rigAt(TRIGS as Record<string, TRig>, id, f) as TRig | undefined) ?? (TRIGS[fallback] as TRig);

/** per-frame uniforms for one place's LSet: sun, ambient, the AO box (local to the place), window apertures + point lights */
export const feedRig = (S: LSet, id: number, rg: TRig, t: number, o: P3, lo: P3, hi: P3, lights: LDef[], ao = 0.5, ap: (Aperture | null)[] = [], fogCap = 0.4) => {
  const sun = worldSun(id);
  S.u.uMapK.value = 1; S.u.uOpen.value = ap.some((a) => a) ? 0 : 1; S.u.uTT.value = t; S.u.uFogCap.value = fogCap; S.u.uSpSh.value = 0.6; S.u.uDK.value = 0;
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
/** a theatrical SPOT on the rig: apex p, unit direction d, cos of the half-angle, colour */
export const setSpot = (S: LSet, p: THREE.Vector3, d: THREE.Vector3, cosA: number, c: C3) => {
  (S.u.uSpP.value as THREE.Vector4).set(p.x, p.y, p.z, cosA); (S.u.uSpD.value as THREE.Vector3).copy(d).normalize(); (S.u.uSpC.value as THREE.Vector3).set(...c);
};
export const lamp = (p: [number, number, number], rg: TRig, k: number, r: number, tint: C3 = [1, 1, 1]): LDef => ({ p: v3(...p), c: [rg.lamp[0] * k * tint[0], rg.lamp[1] * k * tint[1], rg.lamp[2] * k * tint[2]], r });
export const light = (p: [number, number, number], c: C3, k: number, r: number): LDef => ({ p: v3(...p), c: [c[0] * k, c[1] * k, c[2] * k], r });
export const cl = (x: number, a = 0, b = 1) => Math.max(a, Math.min(b, x));

/** an emissive two-picture board (a window view day/dusk, a status board CALM / RED ALERT): k blends A -> B, tint scales */
export const mixBoard = (A: THREE.Texture, B: THREE.Texture, dip = false) => new THREE.ShaderMaterial({
  uniforms: { tA: { value: A }, tB: { value: B }, k: { value: 0 }, tint: { value: new THREE.Vector3(1, 1, 1) } },
  defines: dip ? { DIP: 1 } : {},   // (qa) DIP: A fades fully OUT before B fades in (two words never overlap)
  vertexShader: "varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",
  fragmentShader: `uniform sampler2D tA, tB; uniform float k; uniform vec3 tint; varying vec2 vUv;
    void main(){
    #ifdef DIP
    vec3 c = k < 0.5 ? texture2D(tA, vUv).rgb * (1.0 - 2.0 * k) : texture2D(tB, vUv).rgb * (2.0 * k - 1.0);
    #else
    vec3 c = mix(texture2D(tA, vUv).rgb, texture2D(tB, vUv).rgb, k);
    #endif
    gl_FragColor = vec4(c * tint, 1.0); }`,
  fog: false,
});
