// OWNER: agent b (props). THE CHEESE FINISH of every letter: smooth bevel normals + a glossy two-tone Phong with a soft sky rim.
import * as THREE from "three";
import { twoTone } from "../bridge/shade";

const MC = new Map<string, THREE.MeshPhongMaterial>();
/** vertex-coloured glossy two-tone + self-glow + a soft rim (stronger where the surface looks up) */
/** (id = an own instance, so its .color can be set per frame; the program is shared) */
export const candy = (glow = 0.26, rim = 0.5, spec = 0.62, id = "") => {
  const key = `ceCandy${glow}|${rim}|${spec}`; let m = MC.get(key + id); if (m) return m;
  m = twoTone(new THREE.MeshPhongMaterial({ color: "#ffffff", vertexColors: true, specular: new THREE.Color(spec, spec, spec * 0.94), shininess: spec < 0.3 ? 26 : 85 })); const prev = m.onBeforeCompile, mm = m;
  m.onBeforeCompile = (sh, r) => { prev.call(mm, sh, r); sh.fragmentShader = sh.fragmentShader.replace("#include <color_fragment>", `#include <color_fragment>\ntotalEmissiveRadiance += diffuseColor.rgb * ${glow.toFixed(3)};`)
    .replace("#include <emissivemap_fragment>", `#include <emissivemap_fragment>\n{ float eFr = pow(1.0 - clamp(dot(normal, normalize(vViewPosition)), 0.0, 1.0), 2.2); float eUp = dot(normal, normalize((viewMatrix * vec4(0.0, 1.0, 0.0, 0.0)).xyz)); totalEmissiveRadiance += (diffuseColor.rgb * 0.7 + 0.16) * eFr * ${rim.toFixed(3)} * smoothstep(-0.5, 0.9, eUp); }`)
    // (the big flat front never flashes white as a whole: the hot highlight belongs to the round edges)
    sh.vertexShader = sh.vertexShader.replace("#include <common>", "#include <common>\nvarying float vEgZ;").replace("#include <begin_vertex>", "#include <begin_vertex>\nvEgZ = abs(normal.z);");
    sh.fragmentShader = sh.fragmentShader.replace("#include <common>", "#include <common>\nvarying float vEgZ;").replace("#include <lights_fragment_end>", "#include <lights_fragment_end>\nreflectedLight.directSpecular *= 1.0 - 0.85 * smoothstep(0.9, 1.0, vEgZ);"); };
  m.customProgramCacheKey = () => key; MC.set(key + id, m); return m;
};

/** THE COLOUR LOSS (linear light): 1 = as painted, .5 = pale butter, 0 = cool nonsense grey; the light / dark pattern stays, the hue goes. Shared by the solid letter and its painted front sheet */
export const FRESH_GLSL = `uniform float uFr;
vec3 ceFresh(vec3 c){ float L = dot(c, vec3(0.2126, 0.7152, 0.0722)) / 0.6; L = mix(L, 0.95, 0.5 * (1.0 - uFr) * smoothstep(0.0, 0.1, uFr)); vec3 pale = pow(L, 0.8) * vec3(0.84, 0.67, 0.31), grey = pow(L, 0.8) * vec3(0.46, 0.43, 0.63); return uFr > 0.5 ? mix(pale, c, (uFr - 0.5) * 2.0) : mix(grey, pale, uFr * 2.0); }\n`;
/** the candy finish with its own fresh uniform (one instance per letter, one program) */
export const freshCandy = (u: { value: number }, id: string) => {
  const m = candy(0.24, 0.55, 0.7, id); if (m.userData.fr) return m; m.userData.fr = u; const prev = m.onBeforeCompile, k = m.customProgramCacheKey();
  m.onBeforeCompile = (sh, r) => { prev.call(m, sh, r); sh.uniforms.uFr = m.userData.fr; sh.fragmentShader = sh.fragmentShader.replace("#include <common>", "#include <common>\n" + FRESH_GLSL).replace("#include <color_fragment>", "#include <color_fragment>\ndiffuseColor.rgb = ceFresh(diffuseColor.rgb);"); };
  m.customProgramCacheKey = () => k + "fr"; return m;
};
export const freshBasic = (m: THREE.MeshBasicMaterial, u: { value: number }) => {
  m.onBeforeCompile = (sh) => { sh.uniforms.uFr = u; sh.fragmentShader = sh.fragmentShader.replace("#include <common>", "#include <common>\n" + FRESH_GLSL).replace("#include <map_fragment>", "#include <map_fragment>\ndiffuseColor.rgb = ceFresh(diffuseColor.rgb);"); };
  m.customProgramCacheKey = () => "ceFreshB"; return m;
};

/** smooth normals for an extruded letter: the flat faces stay flat, the round bevel shades like a pillow */
export const pillow = (g: THREE.BufferGeometry) => {
  const p = g.getAttribute("position"), ix = g.index as THREE.BufferAttribute, acc = new Map<string, THREE.Vector3>(), K = (i: number) => `${Math.round(p.getX(i) * 2e3)},${Math.round(p.getY(i) * 2e3)},${Math.round(p.getZ(i) * 2e3)}`, a = new THREE.Vector3(), b = new THREE.Vector3(), c = new THREE.Vector3(); let zM = 0;
  for (let i = 0; i < p.count; i++) zM = Math.max(zM, Math.abs(p.getZ(i)));
  for (let t = 0; t < ix.count; t += 3) { const I = [ix.getX(t), ix.getX(t + 1), ix.getX(t + 2)]; a.fromBufferAttribute(p, I[0]); b.fromBufferAttribute(p, I[1]).sub(a); c.fromBufferAttribute(p, I[2]).sub(a); b.cross(c); if (b.lengthSq() < 1e-16) continue; b.normalize(); if (Math.abs(b.z) > 0.999) continue; for (const i of I) { const k = K(i), v = acc.get(k); if (v) v.add(b); else acc.set(k, b.clone()); } }
  const n = new Float32Array(p.count * 3); for (let i = 0; i < p.count; i++) { const z = p.getZ(i), v = acc.get(K(i)); if (Math.abs(z) > zM - 1e-4 || !v) n.set([0, 0, Math.sign(z) || 1], i * 3); else { a.copy(v).normalize(); n.set([a.x, a.y, a.z], i * 3); } }
  g.setAttribute("normal", new THREE.BufferAttribute(n, 3)); return g;
};
