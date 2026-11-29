// OWNER: interior agent (with cell.ts). INSIDE BEAN's EYE (shot 4), EYE = (2000,0,0): the EYE CONTROL ROOM, a cosy
// retro mission control behind the eyeball. The FRONT wall (a FLAT plane at ROOM_E.z0: the looks agent's caustics
// rely on it) is white sclera plaster with pink veins + rivet rows over a teal dado, and holds the big round WINDOW
// (the cornea): a thick glass porthole in a chunky bolted steel ring, the brass plate "CORNEA - DO NOT TOUCH"; through
// it the blurry golden kitchen OUTSIDE (a painted backdrop at OUTSIDE_Z) with BEAN's giant EYELASHES curving down over
// the top edge (gag); the cast's gas cloud floats between. Under the window the long retro SENSOR CONSOLE (knobs,
// toggles, two CRTs: "AIR QUALITY: OK" -> "ONION!!" + a red squiggle on the sting, a red rotary phone, the "WORLD'S
// BEST NERVE" mug); on the front wall the "DAYS WITHOUT ONION INCIDENT: 0" board, a framed photo of BEAN ("OUR
// BOSS") and a brass pressure gauge; pink vein pipes + droopy cables along the ceiling, fluorescent panels; a tiled
// floor with a round DRAIN (it looks good under the props' flood). The left wall round VALVE_AT, the right console area
// round PANIC_AT and the ceiling bell / beacon / sprinkler spots are left clear for props. Open back (the cameras).
import * as THREE from "three";
import { NOINK } from "../bridge/ink";
import { SHOTS, EYE, V3, WINDOW_L, WINDOW_D, eyeAt } from "./story";
import { IU, imat, rbox, merge, at, mesh, shapeGeo, v3, lerp, sm, TAU, refreshTint } from "./cell_kit";
import { frontWallTex, sideWallTex, floorTex, drainTex, ceilTex, consoleTex, crtTex, daysTex, corneaTex, photoTex, mugTex, outsideTex, lashTex } from "./eyeroom_tex";

const Ey = (x: number, y: number, z: number): V3 => [EYE[0] + x, EYE[1] + y, EYE[2] + z];
// ---------------- CONTRACTS (world metres; LOCAL = relative to EYE) ----------------
/** the control room (local): floor y 0, ceiling y h, side walls x0/x1, the FRONT (window) wall's room-side face z0, the
 *  open back z1 (the cameras stand at z -0.8 .. 3.0, never in a wall) */
export const ROOM_E = { x0: -2.2, x1: 2.2, z0: -2.0, z1: 3.4, h: 2.7 };
/** the round WINDOW (glass centre == EYE + story WINDOW_L exactly, facing +z; radius): the portal 2 landing + the portal
 *  3 out face. It must read crisply at fov 50 from ~0.3 m (portal 3 pushes in close). */
export const WINDOW_AT: V3 = Ey(...WINDOW_L);
export const WINDOW_R = WINDOW_D / 2;
/** the painted OUTSIDE backdrop (the blurry kitchen + BEAN's eyelashes round the edge) sits this far behind the glass;
 *  cast's gas cloud floats between (world z = WINDOW_AT z - 0.3) */
export const OUTSIDE_Z = WINDOW_AT[2] - 0.8;
/** the SENSOR DESK under the window (top centre, local width): the nerve guys stand behind it facing +z */
export const DESK_AT: V3 = Ey(0, 0.72, -1.25);
export const DESK_W = 2.2;

const O = { ox: 2000 };
const pl = (tex: THREE.Texture, w: number, h: number, o: { glow?: number; spec?: number } = {}) =>
  mesh(new THREE.PlaneGeometry(w, h), imat("plain", { map: tex, spec: o.spec ?? 0.08, shin: 14, glow: o.glow ?? 0.15, ...O }), 0, 0, 0, false);

export class EyeRoom {
  root = new THREE.Group();
  private crtA: THREE.Mesh[] = []; private crtB: THREE.Mesh[] = []; private glassMat: THREE.ShaderMaterial;
  constructor() {
    const G = new THREE.Group(); G.position.set(...EYE); this.root.add(G);
    const R = ROOM_E, wx = WINDOW_L[0], wy = WINDOW_L[1], wr = WINDOW_R, wh = wr + 0.02;
    // ---- the FRONT wall: a FLAT plane with the round window hole, a solid slab behind, the reveal tunnel ----
    const hole: [number, number][] = []; for (let i = 0; i < 96; i++) { const a = (i / 96) * TAU; hole.push([wx + wh * Math.cos(a), wy + wh * Math.sin(a)]); }
    const fw = shapeGeo([[R.x0, 0], [R.x1, 0], [R.x1, R.h], [R.x0, R.h]], [hole], R.z0);
    { const p = fw.getAttribute("position"), uv: number[] = []; for (let i = 0; i < p.count; i++) uv.push((p.getX(i) - R.x0) / (R.x1 - R.x0), p.getY(i) / R.h); fw.setAttribute("uv", new THREE.Float32BufferAttribute(uv, 2)); }
    G.add(mesh(fw, imat("plain", { map: frontWallTex(), spec: 0.12, shin: 20, glow: 0.18, ...O }), 0, 0, 0, true));
    {
      const sq = new THREE.Shape([new THREE.Vector2(R.x0 - 0.2, -0.2), new THREE.Vector2(R.x1 + 0.2, -0.2), new THREE.Vector2(R.x1 + 0.2, R.h + 0.2), new THREE.Vector2(R.x0 - 0.2, R.h + 0.2)]);
      sq.holes.push(new THREE.Path(hole.slice().reverse().map((p) => new THREE.Vector2(p[0], p[1]))));
      const slab = new THREE.ExtrudeGeometry(sq, { depth: 0.24, bevelEnabled: false, curveSegments: 8 });
      G.add(mesh(slab, imat("plain", { color: "#e8dcd8", ...O }), 0, 0, R.z0 - 0.26, true));
      const tube = new THREE.CylinderGeometry(wh, wh, 0.27, 96, 1, true); tube.rotateX(Math.PI / 2);
      G.add(mesh(tube, imat("plain", { color: "#e6d2d2", side: THREE.BackSide, glow: 0.25, ...O }), wx, wy, R.z0 - 0.135, false));
    }
    // ---- the WINDOW: chunky bolted steel ring, a brass inner rim, the glass, the plate ----
    const steel = imat("metal", { color: "#b8c2cc", spec: 0.9, shin: 80, fl: 0.8, ...O }), brass = imat("metal", { color: "#e8b860", spec: 1.0, shin: 90, ...O });
    const ringG = new THREE.TorusGeometry(wr + 0.09, 0.085, 14, 96); ringG.scale(1, 1, 0.75);
    G.add(mesh(ringG, steel, wx, wy, R.z0 + 0.03, true));
    G.add(mesh(new THREE.TorusGeometry(wr + 0.015, 0.03, 10, 96), brass, wx, wy, R.z0 + 0.02, false));
    const bolts: THREE.BufferGeometry[] = []; for (let i = 0; i < 12; i++) { const a = (i / 12) * TAU + 0.13; bolts.push(at(new THREE.CylinderGeometry(0.03, 0.03, 0.04, 10).rotateX(Math.PI / 2), wx + Math.cos(a) * (wr + 0.09), wy + Math.sin(a) * (wr + 0.09), R.z0 + 0.1)); }
    G.add(mesh(merge(bolts), brass));
    this.glassMat = new THREE.ShaderMaterial({
      uniforms: { uTint: IU.uTint, uWet: { value: 0 } },
      vertexShader: /* glsl */ `varying vec2 vU; void main(){ vU = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }`,
      fragmentShader: /* glsl */ `uniform vec3 uTint; uniform float uWet; varying vec2 vU;
        void main(){ vec2 p = vU * 2.0 - 1.0; float r = length(p);
          float a = 0.05 + 0.1 * smoothstep(0.6, 1.0, r);
          vec3 c = vec3(0.75, 0.9, 1.0);
          float s1 = smoothstep(0.03, 0.0, abs(length(p - vec2(0.35, -0.35)) - 0.95)) * smoothstep(-0.2, 0.6, -p.x + p.y);
          float s2 = smoothstep(0.015, 0.0, abs(length(p - vec2(0.35, -0.35)) - 0.86)) * smoothstep(0.0, 0.6, -p.x + p.y);
          a += 0.5 * s1 + 0.3 * s2;
          c = mix(c, vec3(1.2), s1 + s2);
          c = mix(c, vec3(0.55, 0.85, 0.95), uWet);
          gl_FragColor = vec4(c * uTint, min(1.0, a * (1.0 + 2.0 * uWet))); }`,
      transparent: true, depthWrite: false,
    });
    const glass = mesh(new THREE.CircleGeometry(wh, 96), this.glassMat, wx, wy, R.z0 - 0.04, false);
    glass.layers.set(NOINK); glass.renderOrder = 4; G.add(glass);
    const plate = pl(corneaTex(), 0.74, 0.13, { glow: 0.2, spec: 0.5 }); plate.position.set(wx, wy - wr - 0.27, R.z0 + 0.012); G.add(plate);
    // ---- OUTSIDE: the blurry golden kitchen + BEAN's eyelashes over the top edge ----
    const out = mesh(new THREE.PlaneGeometry(4.2, 4.2), new THREE.MeshBasicMaterial({ map: outsideTex(), color: new THREE.Color(1.1, 1.05, 1.0) }), wx, wy, OUTSIDE_Z - EYE[2], false);
    out.layers.set(NOINK); G.add(out);
    const lash = mesh(new THREE.PlaneGeometry(2.3, 1.15), imat("plain", { map: lashTex(), alphaTest: 0.5, glow: 0.6, spec: 0.1, side: THREE.DoubleSide, ...O }), wx, wy + wr + 0.02, R.z0 - 0.5, false);
    G.add(lash);
    // ---- side walls, ceiling, floor ----
    const sideT = sideWallTex().clone(); sideT.wrapS = sideT.wrapT = THREE.RepeatWrapping; sideT.repeat.set(R.z1 - R.z0, 1); sideT.needsUpdate = true;
    const sideM = imat("plain", { map: sideT, spec: 0.1, glow: 0.16, ...O });
    const sL = mesh(new THREE.PlaneGeometry(R.z1 - R.z0, R.h), sideM, R.x0, R.h / 2, (R.z0 + R.z1) / 2, true); sL.rotation.y = Math.PI / 2; G.add(sL);
    const sR = mesh(new THREE.PlaneGeometry(R.z1 - R.z0, R.h), sideM, R.x1, R.h / 2, (R.z0 + R.z1) / 2, true); sR.rotation.y = -Math.PI / 2; G.add(sR);
    const shell = imat("plain", { color: "#d8d0d0", ...O });
    G.add(mesh(new THREE.BoxGeometry(0.2, R.h + 0.2, R.z1 - R.z0), shell, R.x0 - 0.11, R.h / 2, (R.z0 + R.z1) / 2, true));
    G.add(mesh(new THREE.BoxGeometry(0.2, R.h + 0.2, R.z1 - R.z0), shell, R.x1 + 0.11, R.h / 2, (R.z0 + R.z1) / 2, true));
    const ceT = ceilTex().clone(); ceT.wrapS = ceT.wrapT = THREE.RepeatWrapping; ceT.repeat.set(R.x1 - R.x0, R.z1 - R.z0); ceT.needsUpdate = true;
    const ce = mesh(new THREE.PlaneGeometry(R.x1 - R.x0, R.z1 - R.z0), imat("plain", { map: ceT, glow: 0.2, ...O }), 0, R.h, (R.z0 + R.z1) / 2, false); ce.rotation.x = Math.PI / 2; G.add(ce);
    G.add(mesh(new THREE.BoxGeometry(R.x1 - R.x0 + 0.4, 0.12, R.z1 - R.z0), shell, 0, R.h + 0.065, (R.z0 + R.z1) / 2, true));
    const flT = floorTex().clone(); flT.wrapS = flT.wrapT = THREE.RepeatWrapping; flT.repeat.set(R.x1 - R.x0, R.z1 - R.z0); flT.needsUpdate = true;
    const fl = mesh(new THREE.PlaneGeometry(R.x1 - R.x0, R.z1 - R.z0), imat("plain", { map: flT, spec: 0.45, shin: 50, glow: 0.1, ...O }), 0, 0, (R.z0 + R.z1) / 2, false); fl.rotation.x = -Math.PI / 2; G.add(fl);
    G.add(mesh(new THREE.BoxGeometry(R.x1 - R.x0 + 0.4, 0.2, R.z1 - R.z0), imat("plain", { color: "#8aa0a8", ...O }), 0, -0.101, (R.z0 + R.z1) / 2, true));
    const dr = mesh(new THREE.CircleGeometry(0.17, 40), imat("plain", { map: drainTex(), alphaTest: 0.5, spec: 0.6, ...O }), 0.15, 0.004, 0.45, false); dr.rotation.x = -Math.PI / 2; G.add(dr);
    // ---- the SENSOR CONSOLE ----
    const dx = DESK_AT[0] - EYE[0], dz = DESK_AT[2] - EYE[2], top = DESK_AT[1];
    G.add(mesh(rbox(DESK_W, top - 0.06, 0.44, 0.04), imat("plain", { color: "#8a9aaa", spec: 0.3, shin: 30, ...O }), dx, (top - 0.06) / 2, dz - 0.02));
    G.add(mesh(rbox(DESK_W + 0.06, 0.06, 0.5, 0.025), imat("plain", { color: "#e8e4dc", spec: 0.4, ...O }), dx, top - 0.03, dz));
    const face = pl(consoleTex(), DESK_W - 0.04, 0.28, { glow: 0.25, spec: 0.3 }); face.position.set(dx, 0.4, dz + 0.205); G.add(face);
    // two CRT monitors at the ends (angled in), each with two stacked screens (calm / alert) swapped on the sting
    const beige = imat("plain", { color: "#e4d8bc", spec: 0.25, ...O });
    for (const s of [-1, 1]) {
      const C = new THREE.Group(); C.position.set(dx + s * 0.88, top, dz + 0.02); C.rotation.y = -s * 0.45; G.add(C);
      C.add(mesh(rbox(0.42, 0.34, 0.36, 0.05), beige, 0, 0.2, -0.04));
      C.add(mesh(rbox(0.3, 0.24, 0.2, 0.06), beige, 0, 0.2, -0.26));
      const a = pl(crtTex(0), 0.33, 0.25, { glow: 1.4, spec: 0.6 }); a.position.set(0, 0.205, 0.141); C.add(a); this.crtA.push(a);
      const b = pl(crtTex(1), 0.33, 0.25, { glow: 1.4, spec: 0.6 }); b.position.set(0, 0.205, 0.141); b.visible = false; C.add(b); this.crtB.push(b);
    }
    // a red rotary phone + the mug
    const red = imat("plain", { color: "#d83a3a", spec: 0.6, shin: 60, ...O });
    const ph = new THREE.Group(); ph.position.set(dx - 0.32, top, dz + 0.1); ph.rotation.y = 0.3; G.add(ph);
    ph.add(mesh(rbox(0.2, 0.08, 0.16, 0.04), red, 0, 0.04, 0));
    ph.add(mesh(new THREE.CylinderGeometry(0.05, 0.05, 0.012, 20), imat("plain", { color: "#f0f0f0", ...O }), 0, 0.086, 0.02));
    ph.add(mesh(merge([at(rbox(0.24, 0.035, 0.05, 0.017), 0, 0.105, -0.045), at(rbox(0.06, 0.05, 0.06, 0.02), -0.1, 0.09, -0.045), at(rbox(0.06, 0.05, 0.06, 0.02), 0.1, 0.09, -0.045)]), red));
    const mug = mesh(new THREE.CylinderGeometry(0.045, 0.042, 0.1, 20, 1, true), imat("plain", { map: mugTex(), spec: 0.4, glow: 0.15, side: THREE.DoubleSide, ...O }), dx + 0.3, top + 0.05, dz + 0.12); mug.rotation.y = -0.9; G.add(mug);
    G.add(mesh(new THREE.CylinderGeometry(0.042, 0.042, 0.004, 20), imat("plain", { color: "#5a3a1a", ...O }), dx + 0.3, top + 0.088, dz + 0.12));
    G.add(mesh(new THREE.TorusGeometry(0.028, 0.009, 8, 16), imat("plain", { color: "#ffffff", ...O }), dx + 0.35, top + 0.05, dz + 0.14));
    // ---- front-wall boards: DAYS WITHOUT ONION INCIDENT (right, high) + BEAN's photo + a pressure gauge (left) ----
    const days = pl(daysTex(), 0.82, 0.455, { glow: 0.3, spec: 0.2 }); days.position.set(1.48, 1.95, R.z0 + 0.012); days.rotation.z = -0.02; G.add(days);
    const pho = pl(photoTex(), 0.36, 0.44, { glow: 0.2, spec: 0.3 }); pho.position.set(-1.45, 1.92, R.z0 + 0.012); pho.rotation.z = 0.05; G.add(pho);
    const gauge = new THREE.Group(); gauge.position.set(-1.45, 1.3, R.z0); G.add(gauge);
    gauge.add(mesh(new THREE.CylinderGeometry(0.16, 0.16, 0.06, 32).rotateX(Math.PI / 2), brass, 0, 0, 0.03));
    gauge.add(mesh(new THREE.CircleGeometry(0.13, 32), imat("plain", { color: "#fffaf0", glow: 0.4, ...O }), 0, 0, 0.062, false));
    gauge.add(mesh(at(new THREE.BoxGeometry(0.012, 0.11, 0.005), 0, 0.05, 0).rotateZ(-0.8), red, 0, 0, 0.066, false));
    // ---- ceiling: pink VEIN pipes (wavy) + droopy cables + two fluorescent panels ----
    const vp: THREE.BufferGeometry[] = [];
    const pipe = (pts: THREE.Vector3[], r: number) => vp.push(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), 60, r, 10, false));
    pipe([v3(R.x0, 2.52, -1.6), v3(-1.0, 2.58, -1.3), v3(0.2, 2.5, -1.5), v3(1.2, 2.56, -1.2), v3(R.x1, 2.5, -1.4)], 0.055);
    pipe([v3(R.x0, 2.6, 0.6), v3(-0.6, 2.55, 0.9), v3(0.6, 2.6, 0.5), v3(R.x1, 2.55, 0.8)], 0.045);
    G.add(mesh(merge(vp), imat("flesh", { color: "#f08aa0", spec: 0.6, shin: 60, glow: 0.2, vdir: 2, ...O })));
    const cb: THREE.BufferGeometry[] = [];
    for (const [x0, x1, z, sg] of [[-2.0, -0.4, 1.6, 0.25], [-0.2, 1.9, 1.9, 0.3], [-1.6, 0.9, -0.2, 0.18]] as [number, number, number, number][]) {
      const pts: THREE.Vector3[] = []; for (let i = 0; i <= 12; i++) { const u = i / 12; pts.push(v3(lerp(x0, x1, u), R.h - 0.03 - sg * Math.sin(Math.PI * u), z + 0.1 * Math.sin(u * 5))); }
      cb.push(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), 40, 0.014, 6, false));
    }
    G.add(mesh(merge(cb), imat("plain", { color: "#3a3a4a", ...O })));
    for (const z of [0.2, 1.8]) {
      G.add(mesh(rbox(1.0, 0.05, 0.3, 0.02), imat("plain", { color: "#d8dce0", ...O }), 0, R.h - 0.03, z, false));
      const tube = mesh(new THREE.PlaneGeometry(0.9, 0.22), imat("plain", { color: "#f4fbff", emissive: new THREE.Color(1.3, 1.4, 1.5), ...O }), 0, R.h - 0.058, z, false); tube.rotation.x = Math.PI / 2; G.add(tube);
    }
    G.traverse((o) => { o.frustumCulled = false; });
  }

  update(id: number, t: number, _f: number, _cam: THREE.PerspectiveCamera) {
    this.root.visible = SHOTS[id - 1].place === "eye";
    if (!this.root.visible) return;
    IU.uT.value = t; refreshTint([1.7, 1.85, 2.0], 0.6);
    IU.uK.value.set(0, 0, 1, 0);
    const e = eyeAt(id, t);
    const alert = e.sting > 0.5;
    this.crtA.forEach((m) => (m.visible = !alert)); this.crtB.forEach((m) => (m.visible = alert));
    this.glassMat.uniforms.uWet.value = 0.35 * sm(e.flood * 2) * (1 - 0.3 * e.wash);
    // fake lights: the window glow, the ceiling panels, the console glow (green -> pulsing red), a front fill
    const P = IU.uPLp.value, Cc = IU.uPLc.value, Rr = IU.uPLr.value;
    const al = e.alarm * (1 - e.flood * 0.7), bl = 0.5 + 0.5 * Math.sin(t * 9);
    P[0].set(EYE[0], 1.5, -1.6); Cc[0].set(1.0, 0.92, 0.75); Rr[0] = 1.7;
    P[1].set(EYE[0], 2.4, 0.6); Cc[1].set(0.55, 0.62, 0.7).multiplyScalar(1 - 0.5 * al); Rr[1] = 2.4;
    P[2].set(EYE[0], 1.0, -1.0); Cc[2].set(lerp(0.15, 0.9 * (0.6 + 0.4 * bl), al), lerp(0.55, 0.1, al), lerp(0.25, 0.08, al)); Rr[2] = 1.0;
    P[3].set(EYE[0], 1.7, 3.2); Cc[3].set(0.32, 0.34, 0.38); Rr[3] = 3.4;
  }
}
