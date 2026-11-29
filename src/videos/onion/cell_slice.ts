// OWNER: interior agent. The onion SLICE: the cut face (z = CELL.z1) around our cell, painted as a sliced onion layer
// made of CELLS: glossy translucent cream flesh with fine parallel veins, a purple-pink middle lamella between cells,
// and every NEIGHBOUR cell drawn as a closed little apartment (its facade: two windows, some lit, a door) so the slice
// reads as a block of flats: "every onion is millions of these". Self-lit (translucent), tinted by the look. Plus the
// onion-layer VAULT overhead (a glowing paper-lantern barrel vault with ribs and veins).
import * as THREE from "three";
import { TONE } from "../bridge/shade";
import { IU, GLSL_NOISE } from "./cell_kit";
import { facadeTex } from "./cell_tex";

/** cell pitch on the slice (x, y) and our cell's outer box (local): x -2.7..2.7, y -0.4..2.65 */
export const PITCH_X = 5.4, PITCH_Y = 3.05, ROW_Y0 = -0.4;
export const sliceMat = () => new THREE.ShaderMaterial({
  uniforms: { uTint: IU.uTint, uFac: { value: facadeTex(0) }, uLit: TONE.uLitCol, uK: IU.uK },
  vertexShader: /* glsl */ `varying vec3 vL; void main(){ vec4 w = modelMatrix * vec4(position, 1.0); vL = w.xyz - vec3(1000.0, 0.0, 0.0); gl_Position = projectionMatrix * viewMatrix * w; }`,
  fragmentShader: /* glsl */ `uniform vec3 uTint; uniform sampler2D uFac; uniform vec3 uLit; uniform vec4 uK; varying vec3 vL;
    ${GLSL_NOISE}
    float sdRR(vec2 p, vec2 b, float r) { vec2 q = abs(p) - b + r; return length(max(q, 0.0)) + min(max(q.x, q.y), 0.0) - r; }
    void main(){
      vec2 p = vL.xy;
      float row = floor((p.y - ${ROW_Y0.toFixed(2)}) / ${PITCH_Y.toFixed(2)});
      float ly = p.y - ${ROW_Y0.toFixed(2)} - row * ${PITCH_Y.toFixed(2)};
      float off = mod(row, 2.0) * ${(PITCH_X / 2).toFixed(2)};
      float col = floor((p.x + ${(PITCH_X / 2).toFixed(2)} - off) / ${PITCH_X.toFixed(2)});
      float lx = p.x - off - col * ${PITCH_X.toFixed(2)};
      // this cell's interior box (x +-2.4, y 0.4 .. 2.8 in row coords) and its outer boundary
      vec2 c = vec2(lx, ly - 1.6);
      float dIn = sdRR(c, vec2(2.4, 1.2), 0.32);
      float dOut = min(min(${(PITCH_X / 2).toFixed(2)} - abs(lx), ly), ${PITCH_Y.toFixed(2)} - ly);
      float aa = fwidth(dIn);
      // flesh: cream, translucent, fine parallel veins (vertical), soft mottle
      vec3 flesh = vec3(0.98, 0.93, 0.78) * (0.92 + 0.12 * iFbm(p * 1.3 + 2.0));
      float gx = p.x * 9.0 + 0.8 * iN(p * vec2(2.0, 0.6));
      float vein = smoothstep(0.88, 0.98, abs(sin(gx * 3.14159))) * (0.5 + 0.5 * iN(p * vec2(3.0, 0.8) + 4.0));
      flesh = mix(flesh, flesh * vec3(0.86, 0.82, 0.62), vein * 0.5);
      // glossy wet sheen bands
      flesh += vec3(0.08, 0.07, 0.05) * smoothstep(0.6, 0.9, iN(vec2(p.x * 0.4 + p.y * 0.9, p.y * 0.2) * 1.7));
      vec3 col3 = flesh;
      // the neighbour's facade inside its walls
      vec2 uv = vec2((lx + 2.4) / 4.8, (ly - 0.4) / 2.4);
      vec3 fac = texture2D(uFac, uv).rgb;
      float hsh = iH(vec2(row, col));
      fac = mix(fac, fac.bgr * vec3(1.0, 0.95, 0.9), step(0.66, hsh) * 0.15 * step(fac.b, fac.r));
      // the lit windows glow (warm, bright)
      float lit = smoothstep(0.62, 0.85, fac.r) * smoothstep(0.55, 0.8, fac.g) * (1.0 - smoothstep(0.55, 0.75, fac.b));
      fac *= 1.0 + 0.55 * lit;
      float ours = (row == 0.0 && col == 0.0) ? 1.0 : 0.0;
      col3 = mix(col3, fac * 0.94, (1.0 - smoothstep(-aa, aa, dIn)) * (1.0 - ours));
      // ink: the inner wall outline (bold) + a fine purple middle lamella on the cell boundary
      float ink = (1.0 - smoothstep(0.0, aa * 2.4, abs(dIn))) * (1.0 - ours);
      float aO = fwidth(dOut);
      float lam = 1.0 - smoothstep(0.0, aO * 1.6, dOut);
      col3 = mix(col3, vec3(0.62, 0.3, 0.5), lam * 0.85);
      col3 *= 1.0 - 0.88 * ink;
      // the purple SKIN at the top of the layer (outer epidermis)
      float skin = smoothstep(2.57, 2.59, p.y);
      col3 = mix(col3, vec3(0.6, 0.24, 0.5), skin);
      // painted light: brighter up top (the light soaks down through the layers), soft darkening far down
      col3 *= 0.82 + 0.22 * smoothstep(-4.0, 2.6, p.y);
      vec3 lk = mix(vec3(1.0), uLit / vec3(2.0, 1.8, 1.3), 0.55);
      gl_FragColor = vec4(col3 * lk * uTint * 0.98, 1.0);
    }`,
});

/** the onion-layer VAULT (a barrel vault along z): glowing translucent flesh seen from below, longitudinal veins,
 *  circumferential RIBS every 2.6 m (darker bands), a hot glow at the crown (the sun outside). aA = angle from the crown. */
export const vaultMat = () => new THREE.ShaderMaterial({
  uniforms: { uTint: IU.uTint, uLit: TONE.uLitCol },
  vertexShader: /* glsl */ `attribute float aA; varying float vA; varying vec3 vL; void main(){ vA = aA; vec4 w = modelMatrix * vec4(position, 1.0); vL = w.xyz - vec3(1000.0, 0.0, 0.0); gl_Position = projectionMatrix * viewMatrix * w; }`,
  fragmentShader: /* glsl */ `uniform vec3 uTint; uniform vec3 uLit; varying float vA; varying vec3 vL;
    ${GLSL_NOISE}
    void main(){
      vec2 q = vec2(vA * 9.0, vL.z * 0.25);
      float crown = 1.0 - smoothstep(0.0, 1.1, abs(vA));
      vec3 c = mix(vec3(1.0, 0.8, 0.5), vec3(1.0, 0.95, 0.78), crown);
      c *= 0.88 + 0.2 * iFbm(vec2(vA * 3.0, vL.z * 0.3) + 1.0);
      // longitudinal veins (fine) + blotchy thicker flesh
      float gx = vA * 46.0 + 0.8 * iN(q);
      float vein = smoothstep(0.9, 0.99, abs(sin(gx))) * (0.5 + 0.5 * iN(q * 2.0));
      c = mix(c, c * vec3(0.8, 0.7, 0.5), vein * 0.6);
      // ribs every 2.6 m (paper-lantern hoops)
      float rz = fract(vL.z / 2.6);
      float rib = smoothstep(0.0, 0.05, rz) * smoothstep(0.17, 0.12, rz);
      float rl = 1.0 - smoothstep(0.0, fwidth(rz) * 2.0, min(abs(rz - 0.0), abs(rz - 0.17)));
      c = mix(c, c * vec3(0.86, 0.66, 0.5), rib * 0.7);
      c *= 1.0 - 0.6 * rl;
      // glow: brighter at the crown, a warm falloff to the sides
      c *= 0.95 + 0.45 * crown;
      vec3 lk = mix(vec3(1.0), uLit / vec3(2.0, 1.8, 1.3), 0.5);
      gl_FragColor = vec4(c * lk * uTint, 1.0);
    }`,
  side: THREE.BackSide,
});
