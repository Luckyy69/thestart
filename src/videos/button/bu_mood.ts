// OWNER: lead. THE MOOD: the colour of a feeling, over the finished picture (after the grade). Outside a round soft wave the world is grey, inside it glows; the red light itself always keeps its colour (it never changes).
import { Effect, BlendFunction } from "postprocessing";
import * as THREE from "three";
import { satAt, PANEL, placeOf, shotAt } from "./story";
const frag = /* glsl */ `uniform float inn, outt, rad, warm; uniform vec2 ctr; uniform vec4 keep; uniform float keepOn;
void mainImage(const in vec4 inputColor, const in vec2 uv, out vec4 outputColor) {
  vec2 d = uv - ctr; d.x *= resolution.x / resolution.y; float r = length(d), k = rad <= 0.0 ? 0.0 : 1.0 - smoothstep(rad - 0.16, rad, r); float s = mix(outt, inn, k);
  if (keepOn > 0.5) { vec2 q = abs(uv - keep.xy) - keep.zw; float m = 1.0 - smoothstep(-0.004, 0.012, max(q.x, q.y)); s = mix(s, max(s, 0.0), m); }
  vec3 c = inputColor.rgb; float l = dot(c, vec3(0.2126, 0.7152, 0.0722)); vec3 g = mix(vec3(l), c, 1.0 + s); float cold = clamp(-s, 0.0, 1.0); g *= mix(vec3(1.0), vec3(0.9, 0.93, 1.04), cold);
  float ring = rad <= 0.0 ? 0.0 : smoothstep(rad - 0.3, rad - 0.1, r) * (1.0 - smoothstep(rad - 0.1, rad + 0.02, r)); g += warm * ring * vec3(0.5, 0.3, 0.08) * (0.4 + l); outputColor = vec4(clamp(g, 0.0, 1.0), inputColor.a); }`;
export class MoodEffect extends Effect {
  private v = new THREE.Vector3();
  constructor() { super("MoodEffect", frag, { blendFunction: BlendFunction.NORMAL, uniforms: new Map<string, THREE.Uniform>([["inn", new THREE.Uniform(0)], ["outt", new THREE.Uniform(0)], ["rad", new THREE.Uniform(0)], ["warm", new THREE.Uniform(0)], ["ctr", new THREE.Uniform(new THREE.Vector2(0.5, 0.5))], ["keep", new THREE.Uniform(new THREE.Vector4(0.5, 0.5, 0.1, 0.1))], ["keepOn", new THREE.Uniform(0)]]) }); }
  set(id: number, f: number, cam: THREE.PerspectiveCamera) {
    const m = satAt(f), U = (k: string) => this.uniforms.get(k)!; U("inn").value = m.inn; U("outt").value = m.out; U("rad").value = m.r; U("warm").value = m.r > 0 && m.r < 1.6 ? 1 : 0; const w = id === 13 ? "mini" : "bean", p = placeOf(w, f); if (p) { this.v.set(p[0], p[1] + 1.0, p[2]).project(cam); (U("ctr").value as THREE.Vector2).set(this.v.x / 2 + 0.5, this.v.y / 2 + 0.5); }
    const on = shotAt(f).place === "city"; U("keepOn").value = on ? 1 : 0; if (on) { const a = this.v.set(PANEL.x - PANEL.w / 2, PANEL.y - PANEL.h / 2, PANEL.z).project(cam).clone(), b = this.v.set(PANEL.x + PANEL.w / 2, PANEL.y + PANEL.h / 2, PANEL.z).project(cam); (U("keep").value as THREE.Vector4).set((a.x + b.x) / 4 + 0.5, (a.y + b.y) / 4 + 0.5, Math.abs(b.x - a.x) / 4, Math.abs(b.y - a.y) / 4); }
  }
}
