// OWNER: agent b (interior). THE EAR LAMPS (shot 3; WORLD coords): two big ear-SHAPED brake-light housings set into the cheek
// room's side walls (EARL_L / EARR_L, EAR_H tall, facing INTO the room; the ear's front edge toward +z = the camera side):
// a chrome housing (the ear outline, extruded), a rubber gasket, a RIBBED red lens (unlit shader: horizontal ribs, a dimpled
// sheen, darker toward the edge) with a raised chrome antihelix ridge (the "C" that makes it read as an EAR), chrome screws.
// veinAt.ears: dark maroon -> BLAZING red (HDR, it blooms) over the 4-frame clunk (552-556), a little mechanical jolt of the
// housing, a soft red halo. Both lamps share the state (the left one comes on in the glide).
import * as THREE from "three";
import { NOINK } from "../bridge/ink";
import { HEAD, EARL_L, EARR_L, EAR_H, veinAt, FPS } from "./story";
import { Batch, flatMat, glowSprite, sph } from "./body_mat";
import { wig } from "./body_kit";

const S = EAR_H / 1.7;
/** the ear outline (u toward the room front, v up), metres */
const EAR_PTS: [number, number][] = [
  [0.06, -0.85], [0.27, -0.79], [0.37, -0.58], [0.31, -0.3], [0.4, -0.04], [0.49, 0.3], [0.44, 0.6], [0.24, 0.8], [-0.06, 0.86],
  [-0.33, 0.74], [-0.48, 0.47], [-0.47, 0.1], [-0.33, -0.14], [-0.26, -0.44], [-0.17, -0.72],
];
const earShape = (k: number, mir = false) => {
  const c = new THREE.CatmullRomCurve3(EAR_PTS.map(([u, v]) => new THREE.Vector3(u * k * S, v * k * S, 0)), true, "centripetal");
  const pts = c.getPoints(120).map((p) => new THREE.Vector2(mir ? -p.x : p.x, p.y));
  if (mir) pts.reverse();
  return new THREE.Shape(pts);
};
const LENS = /* glsl */ `
uniform float uOn, uT, uS;
void main() {
  vec2 p = vUv / uS;                                   // shape coords (ExtrudeGeometry caps: uv = x, y), unit ear
  float e = length(vec2(p.x / 0.5, p.y / 0.86));
  float rib = 0.5 + 0.5 * sin(p.y * 58.0);
  float dim = 0.5 + 0.5 * sin(p.x * 40.0) * sin(p.y * 40.0);
  // (qa B) OFF: a dark dead maroon; ON: a SATURATED deep brake-light red (#ff1a1a) with a small hot core (never a pale pink smear)
  vec3 off = vec3(0.2, 0.03, 0.05) * (0.8 + 0.3 * rib) * (1.0 - 0.35 * smoothstep(0.55, 1.05, e));
  off += vec3(0.18, 0.07, 0.08) * smoothstep(0.9, 1.0, rib) * (1.0 - smoothstep(0.2, 0.9, e)) * 0.5;
  vec3 on = mix(vec3(1.0, 0.03, 0.02), vec3(1.0, 0.42, 0.22), (1.0 - smoothstep(0.0, 0.32, e)) * 0.8) * (0.86 + 0.18 * rib + 0.05 * dim);
  vec3 col = s2l(mix(off, on, uOn));
  col *= 1.0 + uOn * (0.25 + 1.2 * (1.0 - smoothstep(0.0, 0.3, e)));   // a mild HDR punch at the core only (the neutral tone map whitens hot reds: keep the body saturated); the halo + wall spill do the blaze
  gl_FragColor = vec4(col, 1.0);
  #include <colorspace_fragment>
}`;

export class EarLamps {
  root = new THREE.Group();
  private lamps: THREE.Group[] = []; private mats: THREE.ShaderMaterial[] = []; private halos: THREE.Sprite[] = [];
  constructor() {
    for (const [E, right] of [[EARR_L, true], [EARL_L, false]] as const) {
      const g = new THREE.Group(), mir = !right, B = new Batch(0.3);
      // chrome housing (from the wall to just behind the lens) + a rubber gasket
      const hs = new THREE.ExtrudeGeometry(earShape(1.12, mir), { depth: 0.3, bevelEnabled: true, bevelThickness: 0.04, bevelSize: 0.04, bevelSegments: 3, curveSegments: 4 }); hs.translate(0, 0, -0.4); B.add(hs, "#dfe4ee", "chrome");
      const gs = new THREE.ExtrudeGeometry(earShape(1.035, mir), { depth: 0.04, bevelEnabled: false, curveSegments: 4 }); gs.translate(0, 0, -0.07); B.add(gs, "#2a2630", "rubber");
      // chrome screws round the rim
      for (let k = 0; k < EAR_PTS.length; k += 2) { const [u, v] = EAR_PTS[k]; B.add(sph(0.032, (mir ? -u : u) * 1.06 * S, v * 1.06 * S, -0.04, 1, 1, 0.6, 10), "#f4f6fa", "chrome"); }
      // the raised antihelix ridge (the ear's inner "C")
      const ridge = new THREE.CatmullRomCurve3([[0.12, -0.5], [-0.14, -0.3], [-0.26, 0.05], [-0.2, 0.42], [0.04, 0.6], [0.26, 0.48], [0.3, 0.22], [0.16, 0.02]].map(([u, v]) => new THREE.Vector3((mir ? -u : u) * S, v * S, 0.035)));
      B.add(new THREE.TubeGeometry(ridge, 60, 0.035, 10), "#c8ccd6", "chrome");
      B.build(g);
      // the lens
      const m = flatMat(LENS, { uOn: { value: 0 }, uT: { value: 0 }, uS: { value: S } }); this.mats.push(m);
      const side = new THREE.MeshPhongMaterial({ color: "#6a1016", specular: "#ff9a9a", shininess: 60 });
      const lg = new THREE.ExtrudeGeometry(earShape(1.0, mir), { depth: 0.03, bevelEnabled: true, bevelThickness: 0.02, bevelSize: 0.02, bevelSegments: 3, curveSegments: 4 });
      lg.translate(0, 0, -0.05);
      const lens = new THREE.Mesh(lg, [m, side]); lens.frustumCulled = false; g.add(lens);
      const halo = glowSprite("blearhalo2", "rgba(255,40,30,0.95)", "rgba(255,0,0,0.4)"); halo.position.set(0, 0, 0.25); halo.scale.set(2.8 * S, 2.8 * S, 1); halo.visible = false; g.add(halo); this.halos.push(halo);
      g.position.set(HEAD[0] + E[0], HEAD[1] + E[1], HEAD[2] + E[2]); g.rotation.y = right ? -Math.PI / 2 : Math.PI / 2;
      this.root.add(g); this.lamps.push(g);
    }
    this.root.traverse((o) => { o.frustumCulled = false; });
    void NOINK;
  }
  update(id: number, t: number) {
    const on = veinAt(id, t).ears, tc = t - 552 / FPS;
    this.mats.forEach((m) => { m.uniforms.uOn.value = on; m.uniforms.uT.value = t; });
    this.lamps.forEach((g, i) => {
      const E = i === 0 ? EARR_L : EARL_L, j = id === 3 && tc > 0 ? wig(tc - i * 0.03, 30, 0.12) : 0;
      g.position.set(HEAD[0] + E[0] + (i === 0 ? 1 : -1) * 0.025 * j, HEAD[1] + E[1] + 0.012 * j, HEAD[2] + E[2]);
    });
    this.halos.forEach((h) => { h.visible = on > 0.01; (h.material as THREE.SpriteMaterial).opacity = 0.85 * on * (0.94 + 0.06 * Math.sin(t * 7)); });
  }
}
