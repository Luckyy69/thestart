// OWNER: agent b (interior). THE HOLE (street; shots 1-2 + 10): a ragged, inked, glossy-black cartoon blot floating at HOLE_AT.
//   - a flat fan mesh (unlit, depth-writing: the world ink pass draws its torn silhouette) that always turns its face to the camera (a hole
//     IN THE VIEW: from the POV and from the side cameras it reads as the same blot, never as an edge-on sliver or a ball);
//   - a fixed torn outline (seeded harmonics + 9 soft soft torn lobes) with a slow edge undulation (period 240 frames: divides 960 = THE
//     LOOP) and a tiny idle bob (period 120);
//   - THE JELLY WOBBLE: a standing radial wave (3 + 5 lobes) x hookAt.wob x sin(2 pi wph): 0 on frame 0 (the loop lands on a still
//     rim), never a scale pop;
//   - the DIP (hookAt.dip): the rim round the fingertip swells out a little (the blot "gulps" the finger); the fingertip pushed 6 cm behind
//     the blot's plane is hidden by its depth (the blot is opaque + depth-writing);
//   - inside: pure matte black with a faint deep-violet ring just inside the rim (reads as a tunnel opening, not a sticker, not a ball).
// holeShape(theta) is shared with the screen picture (body_screen.ts draws the same blot on the cinema slides).
import * as THREE from "three";
import { BS_PAL, hookAt, FPS } from "./story";
import { flatMat, srgb } from "./body_mat";

const TAU = Math.PI * 2;
const HARM: [number, number, number][] = [[2, 0.04, 0.4], [3, 0.045, 2.1], [5, 0.028, 4.0], [7, 0.02, 1.2], [11, 0.012, 5.3], [17, 0.008, 0.7], [23, 0.005, 2.9]];
/** soft torn lobes: [angle, width, height] (relative radius) */
const SPIKES: [number, number, number][] = [[0.35, 0.16, 0.09], [1.15, 0.09, 0.05], [1.8, 0.2, 0.11], [2.55, 0.1, -0.05], [3.1, 0.14, 0.07], [3.95, 0.12, 0.06], [4.65, 0.22, 0.12], [5.3, 0.1, -0.04], [5.9, 0.13, 0.06]];
const angDist = (a: number, b: number) => { let d = (a - b) % TAU; if (d > Math.PI) d -= TAU; if (d < -Math.PI) d += TAU; return d; };
/** the blot's rim radius factor at angle th (1 = HOLE_R), e = slow edge phase (0..1 over 240 frames) */
export const holeShape = (th: number, e = 0) => {
  let r = 1;
  for (const [k, a, p] of HARM) r += a * Math.sin(k * th + p + (k < 6 ? 0.25 * Math.sin(TAU * e + p) : 0));
  for (const [a, w, h] of SPIKES) { const d = angDist(th, a) / w; r += h * Math.exp(-d * d * 1.6); }
  return r * 0.94;
};

const N = 180;
export class HoleMesh {
  mesh: THREE.Mesh;
  private geo: THREE.BufferGeometry; private pos: Float32Array;
  constructor() {
    // vertices: centre, an inner ring (rr 0.72), an inner ring (rr 0.9), the rim (rr 1)
    const RINGS = [0.72, 0.9, 1.0], nv = 1 + N * RINGS.length;
    this.pos = new Float32Array(nv * 3);
    const rr = new Float32Array(nv); rr[0] = 0;
    RINGS.forEach((q, j) => { for (let i = 0; i < N; i++) rr[1 + j * N + i] = q; });
    const idx: number[] = [];
    for (let i = 0; i < N; i++) idx.push(0, 1 + i, 1 + ((i + 1) % N));
    for (let j = 0; j < RINGS.length - 1; j++) for (let i = 0; i < N; i++) {
      const a = 1 + j * N + i, b = 1 + j * N + ((i + 1) % N), c = a + N, d = b + N;
      idx.push(a, c, b, b, c, d);
    }
    this.geo = new THREE.BufferGeometry();
    this.geo.setAttribute("position", new THREE.BufferAttribute(this.pos, 3));
    this.geo.setAttribute("rr", new THREE.BufferAttribute(rr, 1));
    this.geo.setIndex(idx);
    const mat = flatMat(/* glsl */ `
      uniform vec3 cHole, cSheen; varying float vR;
      void main() {
        float ring = smoothstep(0.55, 0.93, vR) * (1.0 - smoothstep(0.95, 1.0, vR) * 0.6);
        vec3 c = mix(cHole, cSheen, ring * 0.55);
        gl_FragColor = vec4(s2l(c), 1.0);
        #include <colorspace_fragment>
      }`, { cHole: { value: srgb(BS_PAL.hole) }, cSheen: { value: srgb(BS_PAL.holeSheen) } }, { side: THREE.DoubleSide });
    mat.vertexShader = mat.vertexShader.replace("varying vec2 vUv;", "varying vec2 vUv; attribute float rr; varying float vR;").replace("vUv = uv;", "vUv = uv; vR = rr;");
    this.mesh = new THREE.Mesh(this.geo, mat);
    this.mesh.frustumCulled = false; this.mesh.castShadow = false; this.mesh.receiveShadow = false;
  }
  /** pose at (id, t): centre c (world), radius r (m), the camera to face, the fingertip (world, or null) */
  update(id: number, t: number, c: [number, number, number], r: number, cam: THREE.Camera, tip: [number, number, number] | null) {
    const f = t * FPS, H = hookAt(id, t);
    const e = (f % 240) / 240, bob = 0.006 * Math.sin((TAU * f) / 120);
    const m = this.mesh;
    m.position.set(c[0], c[1] + bob, c[2]);
    m.lookAt(cam.position);
    m.updateMatrixWorld(true);
    // the fingertip's angle in the blot's plane (the dip swells the rim round it)
    let tipA = 0;
    if (tip) { const q = m.worldToLocal(new THREE.Vector3(...tip)); tipA = Math.atan2(q.y, q.x); }
    const w = H.wob * Math.sin(TAU * H.wph), dip = tip ? H.dip : 0;
    for (let i = 0; i < N; i++) {
      const th = (i / N) * TAU;
      let k = holeShape(th, e) * (1 + w * (0.07 * Math.cos(3 * th + 0.6) + 0.035 * Math.cos(5 * th + 2.0)));
      if (dip > 0) { const d = angDist(th, tipA) / 0.45; k += 0.09 * dip * Math.exp(-d * d); }
      const cs = Math.cos(th), sn = Math.sin(th);
      for (let j = 0; j < 3; j++) {
        const q = [0.72, 0.9, 1.0][j] * k * r, o = (1 + j * N + i) * 3;
        this.pos[o] = cs * q; this.pos[o + 1] = sn * q; this.pos[o + 2] = 0;
      }
    }
    (this.geo.attributes.position as THREE.BufferAttribute).needsUpdate = true;
  }
}
