// OWNER: lead. QUADS: many small painted cards in ONE draw call (NOINK): the audience, their wigs, the square golden crumbs, the flowers of the ovation. Each quad faces the lens; it picks one cell of a painted atlas,
// has its own size (x may be squashed: a turn), turn, tint and opacity. Written back to front by the caller; it is hidden by the walls and boxes in front of it.
import * as THREE from "three";
import { NOINK } from "../bridge/ink";
export class Quads {
  mesh: THREE.Mesh; k = 0; private g = new THREE.InstancedBufferGeometry(); private a: Record<"iP" | "iS" | "iT" | "iC", THREE.InstancedBufferAttribute>; private mat: THREE.ShaderMaterial;
  constructor(parent: THREE.Object3D, public n: number, map: THREE.Texture, public cols: number, public rows: number, order = 5, solid = true) {
    const q = new THREE.PlaneGeometry(1, 1), mk = (w: number) => { const b = new THREE.InstancedBufferAttribute(new Float32Array(n * w), w); b.setUsage(THREE.DynamicDrawUsage); return b; }; this.g.index = q.index; this.g.setAttribute("position", q.getAttribute("position")); this.g.setAttribute("uv", q.getAttribute("uv")); this.a = { iP: mk(3), iS: mk(3), iT: mk(2), iC: mk(4) }; for (const [k, v] of Object.entries(this.a)) this.g.setAttribute(k, v);
    this.mat = new THREE.ShaderMaterial({ uniforms: { map: { value: map }, uG: { value: new THREE.Vector2(cols, rows) } }, transparent: true, depthWrite: solid, fog: false, side: THREE.DoubleSide,
      vertexShader: `attribute vec3 iP; attribute vec3 iS; attribute vec2 iT; attribute vec4 iC; uniform vec2 uG; varying vec2 vU; varying vec4 vC;
        void main(){ vec3 r = vec3(viewMatrix[0][0], viewMatrix[1][0], viewMatrix[2][0]), u = vec3(viewMatrix[0][1], viewMatrix[1][1], viewMatrix[2][1]); vec2 q = position.xy * iS.xy; float c = cos(iS.z), s = sin(iS.z); q = vec2(q.x * c - q.y * s, q.x * s + q.y * c);
          vU = (vec2(iT.x, uG.y - 1.0 - iT.y) + 0.004 + uv * 0.992) / uG; vC = iC; gl_Position = projectionMatrix * viewMatrix * vec4(iP + r * q.x + u * q.y, 1.0); }`,
      fragmentShader: `uniform sampler2D map; varying vec2 vU; varying vec4 vC; void main(){ vec4 t = texture2D(map, vU); if (t.a < ${solid ? "0.4" : "0.01"}) discard; gl_FragColor = vec4(t.rgb * vC.rgb, t.a * vC.a); }` });
    this.mesh = new THREE.Mesh(this.g, this.mat); this.mesh.layers.set(NOINK); this.mesh.frustumCulled = false; this.mesh.renderOrder = order; parent.add(this.mesh);
  }
  start() { this.k = 0; }
  put(x: number, y: number, z: number, sx: number, sy: number, rot: number, cx: number, cy: number, c: THREE.Color, al = 1) { if (this.k >= this.n || sx < 0.002 || al < 0.01) return; const i = this.k++; this.a.iP.setXYZ(i, x, y, z); this.a.iS.setXYZ(i, sx, sy, rot); this.a.iT.setXY(i, cx, cy); this.a.iC.setXYZW(i, c.r, c.g, c.b, al); }
  end() { this.g.instanceCount = this.k; this.mesh.visible = this.k > 0; for (const v of Object.values(this.a)) v.needsUpdate = true; }
}
