// OWNER: agent b (interior). THE BABY THROAT's machines (shot 5), world coordinates, frustumCulled = false:
//   THE VOICE BOX ROCK: a big smooth lilac river BOULDER (a lathe with a gentle hand-made wobble, a mossy cartoon cap, a darker wet foot)
//     whose foot sinks below the river surface when HIGH so the milk visibly flows AROUND it, never under it; a stone CHIMNEY on top with a
//     front slot (the air beans are seen going down it) reaching up to the nose tunnel; the two crossing lamps on a little bracket on its
//     front shoulder (dark until both go GREEN). It RISES on babyAt.rise (684-700, overshoot) with a landing squash.
//   THE GHOST: a dashed ink circle + a faint fill at ROCK_LOW_L on the cut face (where a grown-up's sits), 690-760, no text.
//   THE TEAT: a giant generic peach silicone teat (glossy, no brand) poking in through the lips with a pastel cap ring outside, pulsing
//     with the sucks (period 10); THE MILK DROP hanging at its tip (the match cut, 660-700), dripping off 700-712.
//   THE MILK RIVER: two glossy cream-white ribbons (NOINK, own soft contour) from the teat down the tongue, SPLITTING around BOTH sides of
//     the rock (MILK_PATH_F + MILK_PATH_B), rejoining behind it and pouring into the food pipe like a little waterfall. The front
//     advances on babyAt.milk (only grows) with a round leading bulge; ripples + foam flecks flow on mph.
//   THE DUCK: a generic yellow rubber duck: it slides out from under the teat on the milk, bobs down the FRONT channel round the rock and
//     parks in a little eddy just past it (748-800, then bobbing in place to the cut): never into the food pipe.
import * as THREE from "three";
import { ctex } from "../bridge/paint";
import { NOINK } from "../bridge/ink";
import { V3, FPS, BABY, ROCK_LOW_L, ROCK_R, MILK_PATH_F, MILK_PATH_B, SW_PAL, babyAt, smooth, clamp01 } from "./story";
import { Batch, pmat, cylY, sph, srgb, GLSL_S2L } from "./body_mat";
import { tint } from "./body_kit";
import { LampHead, crossbuck, stripeTex, INK } from "./body_swkit";

const Hb = (x: number, y: number, z: number): V3 => [BABY[0] + x, BABY[1] + y, BABY[2] + z];
const hs = (a: number, b: number) => { const s = Math.sin(a * 127.1 + b * 311.7) * 43758.5453; return s - Math.floor(s); };
/** the teat tip (world; the milk + the drop come from here) and the teat's collar centre (at the lips) */
export const TEAT_TIP: V3 = Hb(1.41, 2.25, -0.6), TEAT_BASE: V3 = Hb(1.8, 2.4, -0.6);
/** the milk drop's centre while hanging (the match-cut target) + radius */
export const DROP_C: V3 = Hb(1.405, 2.155, -0.6), DROP_R = 0.058;
/** the lamps' mount on the rock (offset from its centre) */
export const ROCK_LAMP_OFF: V3 = [0.33, 0.41, 0.06]; // (QA-B fix 14) lowered 0.25: the crossbuck + lamps clear the nose-tunnel shelf
/** the duck's route: from under the teat along the front channel to its eddy just past the rock */
const DUCK_PATH: V3[] = [Hb(1.52, 2.16, -0.6), ...MILK_PATH_F.slice(0, 4), Hb(-0.42, 1.55, -0.05)];
const DUCK_CURVE = new THREE.CatmullRomCurve3(DUCK_PATH.map((p) => new THREE.Vector3(...p)), false, "centripetal", 0.5);
/** the duck's centre on its route at progress u (0..1, eased here) (world) */
export const duckPoint = (u: number): V3 => { const p = DUCK_CURVE.getPointAt(smooth(clamp01(u))); return [p.x, p.y + 0.025, p.z]; };

// ---------------- the milk ribbon ----------------
const milkMat = (L: number) => new THREE.ShaderMaterial({
  uniforms: { uFront: { value: 0 }, uPh: { value: 0 }, uL: { value: L }, uMilk: { value: srgb("#fbfdff") }, uCream: { value: srgb("#e4ecf6") }, uLine: { value: srgb("#5a6a90") } },
  fog: false,
  vertexShader: `attribute vec3 aC; attribute float aU; uniform float uFront; varying float vU; varying vec3 vN; varying vec3 vW; varying float vA;
    void main(){ float k = 1.0 - smoothstep(uFront - 0.035, uFront, aU); vec3 p = aC + (position - aC) * max(k, 0.0);
      vU = aU; vA = uv.y; vN = normalize(mat3(modelMatrix) * normal); vec4 w = modelMatrix * vec4(p, 1.0); vW = w.xyz; gl_Position = projectionMatrix * viewMatrix * w; }`,
  fragmentShader: `uniform float uFront, uPh, uL; uniform vec3 uMilk, uCream, uLine; varying float vU; varying vec3 vN; varying vec3 vW; varying float vA;
    ${GLSL_S2L}
    float h2(vec2 p){ return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
    float n2(vec2 p){ vec2 i = floor(p), f = fract(p); vec2 u = f * f * (3.0 - 2.0 * f); return mix(mix(h2(i), h2(i + vec2(1, 0)), u.x), mix(h2(i + vec2(0, 1)), h2(i + vec2(1, 1)), u.x), u.y); }
    void main(){
      if (vU > uFront) discard;
      vec3 N = normalize(vN), V = normalize(cameraPosition - vW);
      float ndv = abs(dot(N, V)), up = clamp(N.y * 0.5 + 0.5, 0.0, 1.0);
      vec3 c = mix(uCream, uMilk, 0.55 + 0.45 * up);
      float x = vU * uL - uPh * 0.55;
      float rip = n2(vec2(x * 7.0, vA * 3.0)) * 0.6 + n2(vec2(x * 15.0, vA * 7.0 + 3.0)) * 0.4;
      c = mix(c, uCream * 0.97, smoothstep(0.55, 0.75, rip) * 0.55);                      // soft cream ripples flowing on
      float st = smoothstep(0.86, 0.94, n2(vec2(x * 4.0, vA * 9.0 + 7.0)));
      c = mix(c, vec3(1.0), st * 0.9);                                                      // glossy streaks
      float fl = step(0.93, h2(floor(vec2(x * 22.0, vA * 14.0))));
      c = mix(c, vec3(1.0), fl * 0.8);                                                      // foam flecks
      vec3 H = normalize(normalize(vec3(0.4, 1.0, 0.6)) + V); c += vec3(0.5) * pow(max(dot(N, H), 0.0), 40.0);
      c = mix(c, uLine, smoothstep(0.34, 0.1, ndv) * 0.95);                                 // (QA-B C21) an inky cartoon contour
      gl_FragColor = vec4(s2l(c), 1.0);
      #include <colorspace_fragment>
    }`,
});
/** a lens-section milk ribbon along a smoothed path (width w, thickness th): attributes aC (the centre line), aU (0..1 along), uv.y across */
const milkRibbon = (pts: V3[], w: number, th: number, n = 220) => {
  const curve = new THREE.CatmullRomCurve3(pts.map((p) => new THREE.Vector3(...p)), false, "centripetal", 0.5);
  const prof: [number, number][] = [];
  for (let i = 0; i <= 10; i++) { const a = -1 + (2 * i) / 10; prof.push([a * w / 2, th * Math.sqrt(Math.max(0, 1 - a * a))]); }
  prof.push([w / 2 * 0.92, -th * 0.35], [-w / 2 * 0.92, -th * 0.35]);
  const m = prof.length, pos: number[] = [], C: number[] = [], U: number[] = [], uv: number[] = [], idx: number[] = [];
  const up = new THREE.Vector3(0, 1, 0), zf = new THREE.Vector3(0, 0, 1);
  for (let i = 0; i <= n; i++) {
    const u = i / n, p = curve.getPointAt(u), T = curve.getTangentAt(u);
    const ref = up.clone().lerp(zf, smooth((Math.abs(T.y) - 0.6) / 0.35)).normalize();
    const R = new THREE.Vector3().crossVectors(T, ref).normalize(), Uv = new THREE.Vector3().crossVectors(R, T).normalize();
    for (let j = 0; j < m; j++) {
      const [a, b] = prof[j];
      pos.push(p.x + R.x * a + Uv.x * b, p.y + R.y * a + Uv.y * b, p.z + R.z * a + Uv.z * b);
      C.push(p.x, p.y, p.z); U.push(u); uv.push(u, j / (m - 1));
    }
  }
  for (let i = 0; i < n; i++) for (let j = 0; j < m; j++) { const a = i * m + j, b = i * m + ((j + 1) % m), c = a + m, d = b + m; idx.push(a, c, b, b, c, d); }
  const g = new THREE.BufferGeometry();
  g.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute("aC", new THREE.Float32BufferAttribute(C, 3));
  g.setAttribute("aU", new THREE.Float32BufferAttribute(U, 1)); g.setAttribute("uv", new THREE.Float32BufferAttribute(uv, 2)); g.setIndex(idx);
  g.computeVertexNormals();
  return { g, curve, L: curve.getLength() };
};

// ---------------- the rock ----------------
const rockGeo = () => {
  const P: THREE.Vector2[] = [];
  // a squat, round river boulder (wider than tall above the water; its foot sinks into the river bed)
  const prof: [number, number][] = [[0.0, -0.62], [0.26, -0.6], [0.37, -0.5], [0.43, -0.34], [0.46, -0.16], [0.455, 0.0], [0.42, 0.13], [0.35, 0.24], [0.25, 0.31], [0.15, 0.345]];
  const crv = new THREE.SplineCurve(prof.map(([r, y]) => new THREE.Vector2(r, y)));
  for (const p of crv.getSpacedPoints(48)) P.push(new THREE.Vector2(Math.max(0, p.x) * ROCK_R / 0.42, p.y * ROCK_R / 0.42));
  P[0].x = 0;
  const g = new THREE.LatheGeometry(P, 72);
  const pos = g.getAttribute("position"), col = new Float32Array(pos.count * 3), c = new THREE.Color();
  // (QA-B fix 13) a warmer, darker river STONE (a hint of lilac) that reads against the pale valley
  const base = new THREE.Color("#8c7672"), hi = new THREE.Color("#b49a90"), dk = new THREE.Color("#523e44"), moss = new THREE.Color("#6cb84a"), spot = new THREE.Color("#76605e");
  for (let i = 0; i < pos.count; i++) {
    const x = pos.getX(i), y = pos.getY(i), z = pos.getZ(i), a = Math.atan2(z, x);
    const w = 1 + 0.03 * Math.sin(a * 3 + 1.3) + 0.02 * Math.sin(a * 5 - y * 6) + 0.015 * Math.sin(y * 9 + a * 2);
    pos.setXYZ(i, x * w, y * (1 + 0.04 * Math.sin(a * 2 + 0.5)), z * w);
    c.copy(base).lerp(hi, clamp01((y - 0.0) / 0.25) * 0.6).lerp(dk, clamp01((-y - 0.25) / 0.3) * 0.8);
    if (Math.sin(a * 7 + y * 13) * Math.sin(a * 3 - y * 7) > 0.72) c.lerp(spot, 0.35);
    const mossLine = 0.255 + 0.035 * Math.sin(a * 5) + 0.02 * Math.sin(a * 13 + 1);
    if (y > mossLine) c.copy(moss);
    col[i * 3] = c.r; col[i * 3 + 1] = c.g; col[i * 3 + 2] = c.b;
  }
  g.setAttribute("color", new THREE.BufferAttribute(col, 3)); g.computeVertexNormals();
  return g;
};
const ghostTex = () => ctex("sw_rockghost", 512, 512, (g) => {
  g.fillStyle = "rgba(184,168,200,0.22)"; g.beginPath(); g.arc(256, 256, 236, 0, Math.PI * 2); g.fill();
  g.strokeStyle = INK; g.lineWidth = 14; g.setLineDash([46, 30]); g.lineCap = "round"; g.beginPath(); g.arc(256, 256, 236, 0, Math.PI * 2); g.stroke();
});

export class BabyMachines {
  root = new THREE.Group();
  private rock = new THREE.Group(); private lamps: LampHead; private ghost: THREE.Mesh;
  private teat = new THREE.Group(); private drop: THREE.Mesh;
  private milk: { m: THREE.Mesh; bulb: THREE.Mesh; curve: THREE.CatmullRomCurve3 }[] = [];
  private duck = new THREE.Group();
  private duckCurve = DUCK_CURVE;
  constructor() {
    // ---- the rock + chimney + lamps ----
    this.root.add(this.rock);
    const rm = new THREE.Mesh(rockGeo(), pmat("paint", THREE.FrontSide, 0.28)); rm.castShadow = rm.receiveShadow = true; this.rock.add(rm);
    const cb = new Batch(0.28), top = ROCK_R + 0.55, ch0 = ROCK_R * 0.82;
    const tube = new THREE.CylinderGeometry(0.15, 0.17, top - ch0, 28, 1, true, 0.75, Math.PI * 2 - 1.5); tube.translate(0, (top + ch0) / 2, 0);
    cb.add(tube, "#8c7672", "paint", THREE.DoubleSide);
    const inner = new THREE.CylinderGeometry(0.135, 0.155, top - ch0, 28, 1, true, 0.75, Math.PI * 2 - 1.5); inner.translate(0, (top + ch0) / 2, 0);
    cb.add(inner, "#3e2c30", "paint", THREE.BackSide);
    const rim = new THREE.TorusGeometry(0.16, 0.035, 10, 32); rim.rotateX(Math.PI / 2); rim.translate(0, top, 0); cb.add(rim, "#6e5a58");
    for (const a of [0.75, -0.75]) cb.add(cylY(0.028, top - ch0, 0.16 * Math.sin(a), (top + ch0) / 2, 0.16 * Math.cos(a), 10), "#6e5a58");  // the slot jambs
    // the signal MAST beside the chimney (a striped pole up from the rock's right shoulder, the crossbuck on top, the lamps under it)
    const L0 = ROCK_LAMP_OFF, mastY0 = 0.2;
    cb.build(this.rock, true);
    const mast = new THREE.Mesh(new THREE.CylinderGeometry(0.022, 0.026, L0[1] + 0.16 - mastY0, 12), new THREE.MeshLambertMaterial({ map: stripeTex("rockmast", 128, 512, 3), emissive: new THREE.Color(0.28, 0.28, 0.28) }));
    mast.position.set(L0[0], (L0[1] + 0.16 + mastY0) / 2, L0[2] - 0.04); mast.castShadow = true; this.rock.add(mast);
    const X = crossbuck(0.3); X.position.set(L0[0], L0[1] + 0.2, L0[2] - 0.01); this.rock.add(X);
    this.lamps = new LampHead(0.05, "rock", 6.5); this.lamps.root.position.set(...L0); this.rock.add(this.lamps.root);
    // ---- the ghost ----
    this.ghost = new THREE.Mesh(new THREE.PlaneGeometry(ROCK_R * 2.08, ROCK_R * 2.08), new THREE.MeshBasicMaterial({ map: ghostTex(), transparent: true, depthWrite: false, toneMapped: false }));
    this.ghost.position.set(...Hb(ROCK_LOW_L[0], ROCK_LOW_L[1], 0.045)); this.ghost.layers.set(NOINK); this.ghost.renderOrder = 3; this.root.add(this.ghost);
    // ---- the teat (local +y = toward the tip) ----
    this.root.add(this.teat); this.teat.position.set(...TEAT_BASE);
    const tb = new THREE.Vector3(...TEAT_TIP).sub(new THREE.Vector3(...TEAT_BASE)), tl = tb.length();
    this.teat.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), tb.clone().normalize());
    const tp: [number, number][] = [[0.0, -0.02], [0.27, -0.02], [0.27, 0.05], [0.23, 0.1], [0.21, 0.2], [0.16, 0.33], [0.1, 0.42], [0.085, 0.5], [0.09, 0.62], [0.085, 0.8], [0.055, 0.93], [0.0, 1.0]];
    const tg = new THREE.LatheGeometry(tp.map(([r, y]) => new THREE.Vector2(r, y * tl)), 40); tint(tg, SW_PAL.teat);
    const tm = new THREE.Mesh(tg, pmat("gloss", THREE.FrontSide, 0.3)); tm.castShadow = true; this.teat.add(tm);
    const ring = new THREE.TorusGeometry(0.29, 0.06, 12, 40); ring.rotateX(Math.PI / 2); tint(ring, "#9ad8d0");
    const rmh = new THREE.Mesh(ring, pmat("gloss", THREE.FrontSide, 0.3)); rmh.position.y = -0.03; this.teat.add(rmh);
    // the drop (a teardrop: the neck points up)
    const dp: THREE.Vector2[] = [];
    for (let i = 0; i <= 18; i++) { const y = -1 + (2.5 * i) / 18, r = y < 0.2 ? Math.sqrt(Math.max(0, 1 - y * y)) : 0.98 * Math.pow(Math.max(0, 1 - (y - 0.2) / 1.3), 1.3); dp.push(new THREE.Vector2(r * DROP_R, y * DROP_R)); }
    const dg = new THREE.LatheGeometry(dp, 28); tint(dg, SW_PAL.milk);
    this.drop = new THREE.Mesh(dg, pmat("gloss", THREE.FrontSide, 0.45)); this.root.add(this.drop);
    // ---- the milk river ----
    const tipP = TEAT_TIP;
    for (const [P, dy, dz] of [[MILK_PATH_F, 0.045, 0], [MILK_PATH_B, 0.06, -0.025]] as [V3[], number, number][]) { // (QA-B fix 3) the back stream rides higher: it shows past the rock's flanks // (cam pass) raised: the milk surface rides just above the banks so the river READS
      const pts: V3[] = [[tipP[0], tipP[1] - 0.04, tipP[2]], ...P.map((p) => [p[0], p[1] + dy, p[2] + dz] as V3), Hb(-0.92, -0.4, -0.6 + dz)];
      const R = milkRibbon(pts, P === MILK_PATH_B ? 0.42 : 0.36, 0.075); // (QA-B fix 3) the back channel a touch wider
      const m = new THREE.Mesh(R.g, milkMat(R.L)); m.layers.set(NOINK); m.renderOrder = 1; this.root.add(m);
      const bulb = new THREE.Mesh(new THREE.SphereGeometry(0.1, 20, 12), new THREE.MeshPhongMaterial({ color: SW_PAL.milk, emissive: new THREE.Color("#9c958a"), specular: new THREE.Color(0.6, 0.6, 0.6), shininess: 60 }));
      bulb.scale.set(1, 0.45, 1.15); bulb.layers.set(NOINK); this.root.add(bulb);
      this.milk.push({ m, bulb, curve: R.curve });
    }
    // ---- the duck (facing -x: head + beak on its left) ----
    this.root.add(this.duck);
    const db = new Batch(0.35);
    db.add(sph(0.1, 0, 0.05, 0, 1.15, 0.72, 0.85, 24), SW_PAL.duck, "gloss");
    db.add(sph(0.045, 0.1, 0.1, 0, 0.7, 0.9, 0.8, 12), SW_PAL.duck, "gloss");                          // the tail
    db.add(sph(0.062, -0.075, 0.15, 0, 1, 1, 1, 20), SW_PAL.duck, "gloss");                            // the head
    db.add(sph(0.03, -0.14, 0.135, 0, 1.4, 0.55, 1.1, 12), SW_PAL.duckBeak, "gloss");                  // the beak
    db.add(sph(0.045, 0.02, 0.07, 0.07, 1.4, 0.7, 0.5, 12), "#ffc81e", "gloss");                       // the wing
    db.add(sph(0.045, 0.02, 0.07, -0.07, 1.4, 0.7, 0.5, 12), "#ffc81e", "gloss");
    for (const z of [0.045, -0.045]) { db.add(sph(0.014, -0.1, 0.17, z, 1, 1.2, 0.6, 10), INK, "gloss"); }
    db.build(this.duck, true);
    for (const z of [0.052, -0.052]) { const gl = new THREE.Mesh(new THREE.SphereGeometry(0.005, 6, 4), new THREE.MeshBasicMaterial({ color: "#ffffff" })); gl.position.set(-0.104, 0.178, z); gl.layers.set(NOINK); this.duck.add(gl); }
    this.root.traverse((o) => { o.frustumCulled = false; });
  }
  /** rock: its centre (world) + the rise; green 0..1; teat: suck 0..1, drop 0..1; milk front 0..1 + phase; duck u 0..1 + on */
  update(id: number, t: number, rc: V3, green: number, suck: number, drip: number, front: number, ph: number, duckU: number, duckOn: boolean) {
    const f = t * FPS, B = babyAt(id, t);
    // ---- the rock ----
    this.rock.position.set(...rc);
    const land = f >= 696 ? 0.045 * Math.sin((f - 696) * 1.3) * Math.exp(-(f - 696) / 4) : 0;
    this.rock.scale.set(1 + land * 0.6, 1 - land, 1 + land * 0.6);
    this.lamps.set(0, green);
    // ---- the ghost ----
    this.ghost.visible = B.ghost > 0.003; (this.ghost.material as THREE.MeshBasicMaterial).opacity = B.ghost; this.ghost.scale.setScalar(0.9 + 0.1 * B.ghost);
    // ---- the teat + drop ----
    this.teat.scale.set(1 - 0.06 * suck, 1 + 0.025 * suck, 1 - 0.06 * suck);
    const fall = 1 - drip, dy = -0.42 * fall * fall, sh = drip > 0.999 ? 0.06 * Math.sin(f * 0.63) : 0;
    this.drop.visible = id === 5 && drip > 0.02;
    this.drop.position.set(DROP_C[0], DROP_C[1] + dy, DROP_C[2]);
    const ds = fall < 0.75 ? 1 : 1 - smooth((fall - 0.75) / 0.25);
    this.drop.scale.set(ds * (1 + sh), ds * (1 - sh + 0.25 * fall), ds * (1 + sh));
    // ---- the milk ----
    for (const M of this.milk) {
      const U = (M.m.material as THREE.ShaderMaterial).uniforms; U.uFront.value = front; U.uPh.value = ph;
      M.m.visible = front > 0.001;
      M.bulb.visible = front > 0.001 && front < 0.97;
      if (M.bulb.visible) { const p = M.curve.getPointAt(Math.max(0, front - 0.012)); M.bulb.position.copy(p); M.bulb.scale.set(1.0, 0.5, 1.2).multiplyScalar(smooth(front / 0.03)); }
    }
    // ---- the duck ----
    this.duck.visible = duckOn;
    if (duckOn) {
      const u = smooth(duckU), p = this.duckCurve.getPointAt(u), q = this.duckCurve.getPointAt(Math.min(1, u + 0.02));
      const bob = 0.012 * Math.sin(f * 0.35), roll = 0.09 * Math.sin(f * 0.29 + 0.6);
      this.duck.position.set(p.x, p.y + 0.025 + bob, p.z);
      const yaw = u < 0.999 ? Math.atan2(q.z - p.z, -(q.x - p.x)) * 0.6 : 0.35 * Math.sin(f * 0.07);
      this.duck.rotation.set(0, yaw, roll + (u < 0.999 ? -Math.atan2(q.y - p.y, Math.abs(q.x - p.x) + 1e-4) * 0.5 : 0));
    }
  }
}
