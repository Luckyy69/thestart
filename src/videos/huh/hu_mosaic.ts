// OWNER: lead. BUFFERING: the picture locks into big square blocks. A block = the mean of its own area; it locks when its own threshold is passed; inside the clear rectangles (the figures, whole blocks only) nothing is touched, so a face is either whole or (at the restart) the whole picture is blocks.
// Small slow life while everything stands still: a soft diagonal wave of light and a few blocks that show their neighbour (both change slowly, never from one frame to the next).
import * as THREE from "three";
import { Effect, BlendFunction, EffectAttribute } from "postprocessing";
const frag = /* glsl */ `
uniform float k, full, t; uniform vec4 keep[6];
const vec2 N = vec2(12.0, 21.3333);
float h1(vec2 p){ p = fract(p * vec2(0.1031, 0.1130)); p += dot(p, p.yx + 33.33); return fract((p.x + p.y) * p.x * 7.31 + p.y); }
void mainImage(const in vec4 inputColor, const in vec2 uv, out vec4 outputColor) {
  vec2 id = floor(uv * N), c = (id + 0.5) / N, q = fract(uv * N);
  float hh = h1(id + 3.0), lock = smoothstep(hh * 0.8, hh * 0.8 + 0.2, k);
  if (full < 0.5) for (int i = 0; i < 6; i++) { vec4 r = keep[i]; if (r.z > r.x && c.x > r.x && c.x < r.z && c.y > r.y && c.y < r.w) lock = 0.0; }
  if (lock < 0.01) { outputColor = inputColor; return; }
  float w = sin(t * 0.105 + hh * 6.2832), nb = smoothstep(0.72, 0.95, w) * step(0.62, h1(id + 17.0)) * (1.0 - full);
  vec2 o = vec2(h1(id + 5.0) > 0.5 ? 1.0 : -1.0, h1(id + 9.0) > 0.5 ? 1.0 : 0.0) / N;
  vec3 s = vec3(0.0), s2 = vec3(0.0);
  for (int a = 0; a < 3; a++) for (int b = 0; b < 3; b++) { vec2 d = (vec2(float(a), float(b)) - 1.0) * 0.33 / N; s += texture2D(inputBuffer, clamp(c + d, 0.0, 1.0)).rgb; s2 += texture2D(inputBuffer, clamp(c + d + o, 0.0, 1.0)).rgb; }
  s = mix(s, s2, nb) / 9.0;
  float dg = sin((id.x + id.y) * 0.55 - t * 0.16); s *= 1.0 + 0.1 * dg + 0.14 * (hh - 0.5);
  vec2 e = min(q, 1.0 - q) * vec2(1.0, 1.0); float ed = 1.0 - smoothstep(0.03, 0.055, min(e.x, e.y)); s = mix(s, s * 0.62, ed * 0.8);
  outputColor = vec4(mix(inputColor.rgb, s, step(0.5, lock)), inputColor.a);
}`;
export class MosaicEffect extends Effect {
  constructor() { super("HuMosaic", frag, { blendFunction: BlendFunction.NORMAL, attributes: EffectAttribute.CONVOLUTION, uniforms: new Map<string, THREE.Uniform>([["k", new THREE.Uniform(0)], ["full", new THREE.Uniform(0)], ["t", new THREE.Uniform(0)], ["keep", new THREE.Uniform(Array.from({ length: 6 }, () => new THREE.Vector4()))]]) }); }
  set(k: number, full: boolean, t: number, keep: [number, number, number, number][]) { const u = this.uniforms; u.get("k")!.value = k; u.get("full")!.value = full ? 1 : 0; u.get("t")!.value = t; (u.get("keep")!.value as THREE.Vector4[]).forEach((v, i) => { const r = keep[i]; if (r) v.set(...r); else v.set(1, 1, 0, 0); }); }
}
