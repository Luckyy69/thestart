// OWNER: agent a (sets). Shared material helpers for the twonose places (sets_stoa, sets_hq, sets_booth): cached two-tone Lambert
// materials (bridge/shade twoTone: the look's lit / shade colours + the world sun's shadow map) and a two-tone + warm BACKLIGHT RIM
// variant (foliage / stone silhouettes against a low sun), its strength driven by a shared uniform object per place.
import * as THREE from "three";
import { twoTone } from "../bridge/shade";

const MC = new Map<string, THREE.Material>();
/** a cached two-tone Lambert */
export const tm = (key: string, o: THREE.MeshLambertMaterialParameters = {}) => {
  let m = MC.get(key) as THREE.MeshLambertMaterial | undefined;
  if (!m) { m = twoTone(new THREE.MeshLambertMaterial(o)); MC.set(key, m); }
  return m;
};
/** a two-tone Lambert + a warm BACKLIGHT RIM (fresnel x how far the sun sits behind the surface) + a soft translucency; k = the
 *  shared strength uniform (0 = off) */
export const rimMat = (key: string, o: THREE.MeshLambertMaterialParameters, k: { value: number }, rim = 0.9, trans = 0.25, rimCol = "#ffb060", transCol = "#d8ff70") => {
  let m = MC.get(key) as THREE.MeshLambertMaterial | undefined;
  if (m) return m;
  const mm = twoTone(new THREE.MeshLambertMaterial(o));
  const base = mm.onBeforeCompile, rc = new THREE.Color(rimCol).multiplyScalar(rim), tc = new THREE.Color(transCol).multiplyScalar(trans);
  mm.onBeforeCompile = (sh, r) => {
    base.call(mm, sh, r);
    Object.assign(sh.uniforms, { uRimK: k, uRimC: { value: new THREE.Vector3(rc.r, rc.g, rc.b) }, uTrC: { value: new THREE.Vector3(tc.r, tc.g, tc.b) } });
    sh.fragmentShader = sh.fragmentShader
      .replace("#include <common>", "#include <common>\nuniform vec3 uRimC; uniform vec3 uTrC; uniform float uRimK;")
      .replace("#include <aomap_fragment>", `#if NUM_DIR_LIGHTS > 0
{
  vec3 sV = directionalLights[ 0 ].direction;
  float back = clamp( dot( -geometryViewDir, sV ), 0.0, 1.0 );
  float fr = pow( 1.0 - clamp( abs( dot( geometryNormal, geometryViewDir ) ), 0.0, 1.0 ), 2.4 );
  float vis = max( sunVis, 0.35 );
  reflectedLight.directDiffuse += uRimK * uRimC * fr * smoothstep( 0.05, 0.8, back ) * vis;
  reflectedLight.directDiffuse += uRimK * diffuseColor.rgb * uTrC * smoothstep( 0.0, 0.9, back ) * clamp( dot( -geometryNormal, sV ) * 0.5 + 0.5, 0.0, 1.0 ) * vis;
}
#endif
#include <aomap_fragment>`);
  };
  mm.customProgramCacheKey = () => `tnRim_${rim}_${trans}_${rimCol}_${transCol}`;
  MC.set(key, mm);
  return mm;
};
/** a repeat-wrapped clone of a texture */
export const rep2 = (t: THREE.Texture, x = 1, y = 1) => { const c = t.clone(); c.wrapS = c.wrapT = THREE.RepeatWrapping; c.repeat.set(x, y); c.needsUpdate = true; return c; };
/** value noise (deterministic) */
const vh = (x: number, z: number) => { const s = Math.sin(x * 12.9898 + z * 78.233) * 43758.5453; return s - Math.floor(s); };
export const vnoise = (x: number, z: number) => {
  const xi = Math.floor(x), zi = Math.floor(z), fx = x - xi, fz = z - zi, ux = fx * fx * (3 - 2 * fx), uz = fz * fz * (3 - 2 * fz);
  const a = vh(xi, zi), b = vh(xi + 1, zi), c = vh(xi, zi + 1), d = vh(xi + 1, zi + 1);
  return a + (b - a) * ux + (c - a) * uz + (a - b - c + d) * ux * uz;
};
/** a soft radial-gradient disc texture (the sun disc: an opaque core to 55 % of the radius, a soft limb) */
export const discTexture = () => {
  const cv = document.createElement("canvas"); cv.width = cv.height = 128;
  const g = cv.getContext("2d")!, gr = g.createRadialGradient(64, 64, 0, 64, 64, 64);
  gr.addColorStop(0, "rgba(255,255,255,1)"); gr.addColorStop(0.55, "rgba(255,255,255,1)"); gr.addColorStop(0.8, "rgba(255,255,255,0.4)"); gr.addColorStop(1, "rgba(255,255,255,0)");
  g.fillStyle = gr; g.fillRect(0, 0, 128, 128);
  const t = new THREE.CanvasTexture(cv); t.colorSpace = THREE.SRGBColorSpace; return t;
};
