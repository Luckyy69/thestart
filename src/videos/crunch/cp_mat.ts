// OWNER: lead (sets). The materials of everything built: two-tone vertex colours + a soft light rim. cleanMat = smooth, plushMat = the same with a soft velvet sheen, texMat = a painted map.
import * as THREE from "three";
import { twoTone } from "../bridge/shade";
const patch = (m: THREE.MeshLambertMaterial, key: string, rim: number, sheen: number, glow = 0) => {
  const base = m.onBeforeCompile; m.onBeforeCompile = (sh, r) => { base.call(m, sh, r);
    sh.fragmentShader = sh.fragmentShader.replace("#include <aomap_fragment>", `#if NUM_DIR_LIGHTS > 0
{ vec3 rU = normalize( ( viewMatrix * vec4( 0.0, 1.0, 0.0, 0.0 ) ).xyz ); float rN = 1.0 - clamp( dot( geometryNormal, geometryViewDir ), 0.0, 1.0 ), rF = pow( rN, 2.4 ) * smoothstep( -0.15, 0.7, dot( geometryNormal, rU ) + 0.35 * dot( geometryNormal, directionalLights[ 0 ].direction ) );
  reflectedLight.directDiffuse += ( diffuseColor.rgb * 0.55 + 0.1 ) * uLitCol * rF * ${rim.toFixed(2)}; reflectedLight.directDiffuse += diffuseColor.rgb * uLitCol * pow( rN, 1.3 ) * ${sheen.toFixed(2)}; }
#endif
#include <aomap_fragment>`).replace("#include <color_fragment>", `#include <color_fragment>\n${glow ? `totalEmissiveRadiance += diffuseColor.rgb * ${glow.toFixed(3)};` : ""}`); }; m.customProgramCacheKey = () => "cpMat" + key + rim + sheen + glow; return m;
};
let CM: THREE.MeshLambertMaterial | null = null, PM: THREE.MeshLambertMaterial | null = null, GM: THREE.MeshLambertMaterial | null = null;
export const cleanMat = () => (CM = CM ?? patch(twoTone(new THREE.MeshLambertMaterial({ vertexColors: true })), "C", 0.5, 0));
/** velvet */
export const plushMat = () => (PM = PM ?? patch(twoTone(new THREE.MeshLambertMaterial({ vertexColors: true })), "P", 0.3, 0.5));
/** gilded wood: a little glow of its own */
export const goldMat = () => (GM = GM ?? patch(twoTone(new THREE.MeshLambertMaterial({ vertexColors: true })), "G", 0.8, 0.15, 0.12));
const TM = new Map<string, THREE.MeshLambertMaterial>();
export const texMat = (map: THREE.Texture, glow = 0, side: THREE.Side = THREE.FrontSide) => { const k = map.uuid + glow + side; let m = TM.get(k); if (!m) { m = patch(twoTone(new THREE.MeshLambertMaterial({ map, side })), "T", 0.3, 0, glow); TM.set(k, m); } return m; };
