// OWNER: interior agent (with brain.ts). INSIDE THE LEG (shot 2), LINE = (1000,0,0): "the line". A sunny cartoon
// landscape of soft peach-pink MUSCLE meadows (fibre furrows running along x like ploughed rows, round yellow fat-cell
// shrubs, a red CAPILLARY creek with drifting blood cells and a tiny footbridge, the chalk-white FEMUR cliff along the
// back, a painted horizon of pink muscle hills all round), where the NERVE is a thick glossy glowing CABLE (copper bands,
// a flowing light stripe toward BRAIN HQ) lying on little wooden trestles with green-glass insulators. It leaves FOOT HQ
// (a red-brick sorting office: the round enamel FOOT sign = portal 0 landing, a "FOOT HQ" fascia, a green door, a
// pigeonhole window, a sock drying on a line, a "WIPE YOUR TOES" mat, a MESSAGE STOP, a foot weathervane), runs past the
// SQUEEZE point (a "PLEASE DO NOT SIT ON THE NERVE" sign right next to it) and up a long hill to BRAIN HQ (brain.ts).
// On "sit" a gigantic cartoon pair of denim JEANS descends out of the sky and SITS on the cable (squish: it flattens
// into the ground, trestles wobble, the stripe stops + the line goes dark downstream), the cable bulges behind the pinch
// (jam), the butt lifts off (spring: BOING), the light rushes back, then the cable THRASHES like a released hose
// (writhe; sparks are fx's). Signs: "BRAIN HQ 1 m up / FOOT HQ <-", "SPEED LIMIT 120 m/s", "CAUTION: TICKLISH AREA".
// (Messengers, operators = cast; lamps = props; dust, SQUISH, HONK, sparks = fx.)
// Everything is a pure function of (id, t); nothing pops.
import * as THREE from "three";
import { NOINK } from "../bridge/ink";
import { twoTone } from "../bridge/shade";
import { SHOTS, LINE, V3, SIGN_L, SIGN_D, SQUEEZE_L, BRAIN_O, W, FPS, lineAt } from "./story";
import { LU, lmat, rbox, rodGeo, merge, at, mesh, v3, h1, lerp, cl01, sm, wig, TAU, refreshTint, C } from "./line_kit";
import { brickTex, footSignTex, fasciaTex, doorTex, pigeonTex, upWinTex, matTex, postTex, roadTex, denimTex, teeTex, horizonTex, DENIM_W, DENIM_H } from "./line_tex";
import { CABLE_R as CR, CABLE_PTS as CP, CABLE_LEN as CL, SQUEEZE_S as SQS, HQ_S as HQS, D_SQ, RINGS, flatK, deformAt, writheD, cableTop, restAt } from "./line_cable";

const Li = (x: number, y: number, z: number): V3 => [LINE[0] + x, LINE[1] + y, LINE[2] + z];
// ---------------- CONTRACTS (world metres; LOCAL = relative to LINE) ----------------
/** FOOT HQ (local footprint + height; its front (door) face at z1, the round sign == LINE + story SIGN_L (portal 0
 *  landing: crisp at fov 50 from ~0.6 m), the DOOR where the messengers come out (world, sole level) */
export const FOOTHQ = { x0: -4.2, x1: -2.6, z0: -1.5, z1: -0.3, h: 1.9 };
export const FOOT_SIGN_AT: V3 = Li(...SIGN_L);
export const FOOT_SIGN_R = SIGN_D / 2;
export const FOOT_DOOR_AT: V3 = Li(-3.0, 0, -0.25);
/** the nerve CABLE: its centreline control points (world; [2] == LINE + story SQUEEZE_L; the drawn tube is a smooth
 *  centripetal Catmull-Rom through them; the last ones run inside BRAIN HQ along the left wall, up the back corner and
 *  into the FOOT lamp socket) and radius. */
export const CABLE_R = CR;
export const CABLE_PTS: V3[] = CP;
export const CABLE_LEN = CL;
/** arc parameter (0 = FOOT HQ .. 1 = the FOOT lamp in BRAIN HQ) of the squeeze point and of BRAIN HQ's open front */
export const SQUEEZE_S = SQS;
export const HQ_S = HQS;
/** the giant BUTT: its centre (x, z: world) above the squeeze, width, and buttY(id,t) = the world y of its underside
 *  (high in the sky .. hanging ominously ~2.6 m up on "long" .. resting on the flattened cable, pressed into the
 *  ground .. lifting off out of frame on "stand up") */
export const BUTT_AT: V3 = Li(SQUEEZE_L[0], 0, SQUEEZE_L[2] - 0.1);
export const BUTT_W = 2.6;
const T_HANG = W.long + 0.25, T_HIT = W.crush - 0.04, Y_REST = LINE[1] + 0.075, Y_HANG = LINE[1] + 2.6, Y_SKY = LINE[1] + 13;
export const buttY = (id: number, t: number) => {
  if (id !== 2 || t < W.sit - 0.15) return Y_SKY + 10;
  let y: number;
  if (t < T_HANG) { const u = cl01((t - (W.sit - 0.15)) / (T_HANG - (W.sit - 0.15))); y = lerp(Y_SKY + 10, Y_HANG, 1 - (1 - u) ** 3); }
  else if (t < T_HIT) { const u = cl01((t - T_HANG) / (T_HIT - T_HANG)); y = lerp(Y_HANG, Y_REST, u * u * u); }
  else y = Y_REST;
  const L = lineAt(id, t);
  if (L.lift > 0) y += 0.06 * Math.sin(Math.PI * cl01(L.lift * 5)) + 16 * L.lift ** 2.4;
  return y;
};
/** 0..1 how flat the cable is under the butt (0 round, 1 squashed to ~25 % height over ~1.2 m round SQUEEZE_S); the
 *  drawing adds the spring-back overshoot (BOING) */
export const squish = (id: number, t: number) => lineAt(id, t).squish;
/** the thrash: a world-space offset of the cable centreline at arc param s (a released garden hose: travelling waves,
 *  biggest round the squeeze, pinned at FOOT HQ and at the foot of the hill, pure function of t) */
export const writhe = (id: number, t: number, s: number): V3 => writheD(id, t, Math.max(0, Math.min(1, s)) * CABLE_LEN);
/** a point on top of the cable at arc param s (0..1) at (id,t): centreline + writhe + squish / bulge (messengers ride
 *  here; exactly what is drawn) */
export const cableAt = (s: number, id: number, t: number): V3 => cableTop(s, id, t);
/** the ground height (world y) at world (x, z) in the meadow (for cast soles + camera clearance): flat 0 round the
 *  squeeze + FOOT HQ, rising up a long hill to the BRAIN HQ plateau (y BRAIN_O[1]) behind-right; gentle swells far
 *  away; the capillary creek is a shallow dip */
const CREEK: [number, number][] = [[-14, -4.2], [-8, -3.4], [-4.5, -2.5], [-1.2, -2.15], [1.2, -1.5], [2.15, -0.75], [3.2, 0.2], [5.2, 1.0], [9, 1.6], [16, 2.2]];
const creekDist = (lx: number, lz: number) => {
  let best = 1e9;
  for (let i = 0; i < CREEK.length - 1; i++) {
    const [ax, az] = CREEK[i], [bx, bz] = CREEK[i + 1], dx = bx - ax, dz = bz - az;
    const u = Math.max(0, Math.min(1, ((lx - ax) * dx + (lz - az) * dz) / (dx * dx + dz * dz)));
    best = Math.min(best, Math.hypot(lx - ax - dx * u, lz - az - dz * u));
  }
  return best;
};
const hillY = (lx: number, lz: number) => {
  const kx = Math.max(0, Math.min(1, (lx + 3.0) / 6.0));
  const k = Math.max(0, Math.min(1, (-lz - 1.0) / 6.0)) * kx * kx * (3 - 2 * kx);
  return BRAIN_O[1] * k * k * (3 - 2 * k);
};
export const groundY = (x: number, z: number) => {
  const lz = z - LINE[2], lx = x - LINE[0];
  let y = hillY(lx, lz);
  const far = sm((Math.hypot(lx + 0.5, lz - 1.5) - 7.5) / 4) * (1 - sm((y - 0.2) / 0.6));
  y += far * 0.35 * (0.5 + 0.5 * Math.sin(lx * 0.42 + 1.3) * Math.sin(lz * 0.37 + 0.4));
  const cd = creekDist(lx, lz);
  if (cd < 0.5) y -= 0.11 * sm((0.5 - cd) / 0.28) * (1 - sm((y - 0.3) / 0.3));
  return LINE[1] + y;
};

// ---------------- the cable material ----------------
const CU = {
  uSq: { value: 0 }, uFlowUp: { value: 0 }, uFlowDn: { value: 0 }, uDarkF: { value: -99 }, uLitF: { value: -99 }, uFreak: { value: 0 }, uCT: { value: 0 }, uFlare: { value: 0 },
};
const cableMat = () => {
  const m = new THREE.MeshPhongMaterial({ color: "#ffb52e", specular: new THREE.Color(0.55, 0.5, 0.4), shininess: 70 });
  twoTone(m);
  const prev = m.onBeforeCompile;
  m.onBeforeCompile = (sh, r) => {
    prev.call(m, sh, r);
    Object.assign(sh.uniforms, CU);
    sh.vertexShader = sh.vertexShader
      .replace("#include <common>", "#include <common>\nattribute float aS; attribute float aA; varying float vS; varying float vA;")
      .replace("#include <begin_vertex>", "#include <begin_vertex>\nvS = aS; vA = aA;");
    sh.fragmentShader = sh.fragmentShader
      .replace("#include <common>", `#include <common>
        varying float vS; varying float vA;
        uniform float uSq, uFlowUp, uFlowDn, uDarkF, uLitF, uFreak, uCT, uFlare;
        float cDark() { float x = vS - uSq; if (x < 0.0) return 0.0;
          return (1.0 - smoothstep(uDarkF - 0.7, uDarkF, x)) * smoothstep(uLitF - 0.9, uLitF, x); }
        float cBand() { float bp = fract(vS / 0.5 + 0.25); return 1.0 - smoothstep(0.035, 0.042, abs(bp - 0.5)); }`)
      .replace("#include <color_fragment>", `#include <color_fragment>
        {
          float dk = cDark(), band = cBand();
          float bp = fract(vS / 0.5 + 0.25), bw = abs(bp - 0.5);
          float edge = 1.0 - smoothstep(0.0, fwidth(bp) * 1.4 + 1e-4, abs(bw - 0.042));
          diffuseColor.rgb = mix(diffuseColor.rgb, vec3(0.8, 0.44, 0.22), band);
          diffuseColor.rgb = mix(diffuseColor.rgb, vec3(0.6, 0.47, 0.36), dk * 0.6 * (1.0 - band));
          diffuseColor.rgb *= 1.0 - 0.8 * edge;
          diffuseColor.rgb *= 0.8 + 0.2 * smoothstep(-1.0, 0.2, vA);
        }`)
      .replace("#include <lights_fragment_end>", `#include <lights_fragment_end>
        {
          float dk = cDark(), band = cBand();
          float ph = vS < uSq ? uFlowUp : uFlowDn;
          float q = fract((vS - ph) / 0.7);
          float dash = smoothstep(0.5, 0.72, q) * (1.0 - smoothstep(0.86, 0.98, q));
          float stripe = smoothstep(0.55, 0.8, vA);
          float live = 1.0 - dk;
          totalEmissiveRadiance += vec3(1.0, 0.6, 0.15) * (0.3 + 0.22 * stripe) * live * (1.0 - band) * (1.0 + uFlare);
          totalEmissiveRadiance += vec3(1.7, 1.3, 0.6) * stripe * (0.3 + 1.5 * dash) * live * (1.0 - band) * (1.0 + 0.35 * uFlare);
          float fz = uFreak * step(0.62, fract(sin(floor(vS * 6.0) * 91.7 + floor(uCT * 10.0) * 17.3) * 43758.5));
          totalEmissiveRadiance += vec3(1.2, 1.4, 1.6) * fz * 0.55 * (1.0 - band);
        }`);
  };
  m.customProgramCacheKey = () => "asCable2";
  return m;
};

const SEGS = 18;
/** temporary inspection cameras (frame -> [pos, look, fov], LINE-local). MUST be null when shipping. */
const DEBUG_CAM: Record<number, [V3, V3, number]> | null = null;
type Trestle = { g: THREE.Group; d: number; base: number };

export class Line {
  root = new THREE.Group();
  private butt = new THREE.Group(); private buttBody = new THREE.Group();
  private cable: THREE.Mesh; private cpos!: THREE.BufferAttribute; private cnor!: THREE.BufferAttribute; private cableStatic = false;
  private trestles: Trestle[] = [];
  private cells: THREE.InstancedMesh; private cellD: { u: number; off: number; sp: number; r: number }[] = [];
  private creekC: THREE.CatmullRomCurve3;
  private wobblers: { o: THREE.Object3D; base: THREE.Euler; k: number }[] = [];
  private sock = new THREE.Group(); private vane = new THREE.Group();
  private m4 = new THREE.Matrix4(); private q = new THREE.Quaternion(); private e = new THREE.Euler(); private tv = new THREE.Vector3(); private tv2 = new THREE.Vector3(); private tv3 = new THREE.Vector3();
  private phaseCache = new Map<number, number>();

  constructor() {
    const G = new THREE.Group(); G.position.set(...LINE); this.root.add(G);
    const gy = (x: number, z: number) => groundY(LINE[0] + x, LINE[2] + z) - LINE[1];
    // ================= the MEADOW (displaced plane, muscle fibre shader) =================
    {
      const pg = new THREE.PlaneGeometry(90, 90, 220, 220); pg.rotateX(-Math.PI / 2); pg.translate(0, 0, -12);
      const pos = pg.attributes.position as THREE.BufferAttribute;
      for (let i = 0; i < pos.count; i++) pos.setY(i, gy(pos.getX(i), pos.getZ(i)));
      pg.computeVertexNormals();
      G.add(mesh(pg, lmat("muscle", { color: "#f4ab9c", spec: 0.12, shin: 18 }), 0, 0, 0, false));
    }
    // ================= the CAPILLARY creek: red glossy water, drifting blood cells, a tiny footbridge =================
    {
      this.creekC = new THREE.CatmullRomCurve3(CREEK.map(([x, z]) => v3(x, 0, z)), false, "centripetal");
      const N = 300, P: number[] = [], U: number[] = [], I: number[] = [];
      for (let i = 0; i <= N; i++) {
        const p = this.creekC.getPointAt(i / N), tg = this.creekC.getTangentAt(i / N), nx = -tg.z, nz = tg.x;
        for (const s of [-1, 1]) { P.push(p.x + nx * s * 0.27, gy(p.x, p.z) + 0.045, p.z + nz * s * 0.27); U.push((i / N) * 60, s * 0.5 + 0.5); }
      }
      for (let i = 0; i < N; i++) { const a = i * 2; I.push(a, a + 1, a + 2, a + 1, a + 3, a + 2); }
      const wg = new THREE.BufferGeometry(); wg.setAttribute("position", new THREE.Float32BufferAttribute(P, 3)); wg.setAttribute("uv", new THREE.Float32BufferAttribute(U, 2)); wg.setIndex(I); wg.computeVertexNormals();
      const wm = new THREE.MeshPhongMaterial({ color: "#d4283a", specular: new THREE.Color(0.9, 0.8, 0.8), shininess: 90, emissive: new THREE.Color(0.25, 0.02, 0.05) });
      twoTone(wm);
      const pw = wm.onBeforeCompile;
      wm.onBeforeCompile = (sh, r) => {
        pw.call(wm, sh, r); Object.assign(sh.uniforms, { uT: LU.uT });
        sh.vertexShader = sh.vertexShader.replace("#include <common>", "#include <common>\nvarying vec2 vU2;").replace("#include <begin_vertex>", "#include <begin_vertex>\nvU2 = uv;");
        sh.fragmentShader = sh.fragmentShader.replace("#include <common>", "#include <common>\nvarying vec2 vU2; uniform float uT;")
          .replace("#include <color_fragment>", `#include <color_fragment>
            float fl = sin((vU2.x - uT * 1.4) * 6.0 + sin(vU2.y * 9.0 + vU2.x) * 1.2);
            diffuseColor.rgb = mix(diffuseColor.rgb, vec3(1.0, 0.55, 0.55), smoothstep(0.8, 0.95, fl) * 0.6);
            diffuseColor.rgb *= 0.8 + 0.2 * smoothstep(0.0, 0.25, min(vU2.y, 1.0 - vU2.y));`);
      };
      wm.customProgramCacheKey = () => "asCreek1";
      G.add(mesh(wg, wm, 0, 0, 0, false));
      const cg = new THREE.TorusGeometry(0.05, 0.028, 8, 16); cg.rotateX(Math.PI / 2); cg.deleteAttribute("uv");
      const cy = new THREE.CylinderGeometry(0.05, 0.05, 0.02, 16); cy.deleteAttribute("uv");
      this.cells = new THREE.InstancedMesh(merge([cg, cy]), lmat("plain", { color: "#e8384a", spec: 0.5, shin: 60, glow: 0.12 }), 26);
      for (let i = 0; i < 26; i++) this.cellD.push({ u: h1(i + 3), off: (h1(i + 7) - 0.5) * 0.3, sp: 0.006 + 0.004 * h1(i + 9), r: h1(i + 11) * TAU });
      this.cells.castShadow = false; G.add(this.cells);
      const bp = this.creekC.getPointAt(0.31), bt = this.creekC.getTangentAt(0.31);
      const Bg = new THREE.Group(); Bg.position.set(bp.x, gy(bp.x, bp.z) + 0.03, bp.z); Bg.rotation.y = Math.atan2(bt.x, bt.z); G.add(Bg);
      const deck: THREE.BufferGeometry[] = [];
      for (let i = -4; i <= 4; i++) deck.push(at(rbox(0.42, 0.03, 0.075, 0.01), 0, 0.12 * Math.cos((i / 5) * Math.PI / 2) + 0.03, i * 0.085));
      for (const s of [-1, 1]) { for (const z of [-0.36, 0, 0.36]) deck.push(at(new THREE.BoxGeometry(0.03, 0.26, 0.03), s * 0.2, 0.2 - Math.abs(z) * 0.15, z)); deck.push(at(rbox(0.03, 0.03, 0.8, 0.01), s * 0.2, 0.32, 0)); }
      Bg.add(mesh(merge(deck.map((g) => { g.deleteAttribute("uv"); return g; })), lmat("wood", { color: "#b07a44", spec: 0.15 })));
    }
    // ================= the FEMUR: a long chalk-white bone cliff along the back + knobbly ends =================
    {
      const bone = lmat("plain", { color: "#f6efe0", spec: 0.25, shin: 30, glow: 0.12 });
      const bg = new THREE.CylinderGeometry(2.4, 2.4, 34, 40, 24, true); bg.rotateZ(Math.PI / 2);
      const p = bg.attributes.position as THREE.BufferAttribute;
      for (let i = 0; i < p.count; i++) { const x = p.getX(i), k = 1 + 0.06 * Math.sin(x * 0.7) + 0.04 * Math.sin(x * 2.1 + 1); p.setY(i, p.getY(i) * k); p.setZ(i, p.getZ(i) * k); }
      bg.computeVertexNormals();
      G.add(mesh(bg, bone, -7, -0.9, -19, false));
      G.add(mesh(merge([at(new THREE.SphereGeometry(3.0, 32, 20), 10.5, -0.2, -18.2), at(new THREE.SphereGeometry(2.6, 32, 20), 11.2, 0.2, -21.5), at(new THREE.SphereGeometry(2.8, 32, 20), -24.5, -0.4, -19.2)]), bone, 0, 0, 0, false));
      const holes: THREE.BufferGeometry[] = [];
      for (let i = 0; i < 9; i++) { const x = -20 + i * 3.6 + h1(i) * 1.5, a = 0.5 + h1(i + 4) * 0.8; holes.push(at(new THREE.SphereGeometry(0.22 + 0.15 * h1(i + 2), 12, 8).scale(1.6, 1, 0.4), x, -0.9 + 2.45 * Math.cos(a), -19 + 2.45 * Math.sin(a))); }
      G.add(mesh(merge(holes), lmat("plain", { color: "#d8c8b0" }), 0, 0, 0, false));
    }
    // ================= the painted horizon ring (pink muscle hills), lookable both ways =================
    {
      const t = horizonTex().clone(); t.repeat.set(3, 1); t.wrapS = THREE.RepeatWrapping; t.needsUpdate = true;
      const h = new THREE.Mesh(new THREE.CylinderGeometry(42, 42, 9, 96, 1, true), new THREE.MeshBasicMaterial({ map: t, transparent: true, side: THREE.BackSide, depthWrite: false }));
      h.position.set(0, 3.5, -10); h.layers.set(NOINK); h.frustumCulled = false; h.renderOrder = -0.5; G.add(h);
    }
    // ================= FAT-CELL shrubs + tiny fibre flowers =================
    {
      const cab: [number, number][] = []; for (let i = 0; i <= 80; i++) { const p = restAt((i / 80) * HQ_S); cab.push([p[0] - LINE[0], p[2] - LINE[2]]); }
      const ok = (x: number, z: number) => {
        if (z > 0.55 && x > -3.8 && x < 2.8) return false;
        if (x > FOOTHQ.x0 - 0.5 && x < FOOTHQ.x1 + 0.4 && z > FOOTHQ.z0 - 0.4 && z < 0.7) return false;
        if (Math.abs(x) < 1.9 && z > -1.7 && z < 0.8) return false;
        if (creekDist(x, z) < 0.55) return false;
        for (const [cx, cz] of cab) if (Math.hypot(cx - x, cz - z) < 0.75) return false;
        if (x > 3 && x < 11.5 && z > -12.5 && z < -3) return false;                   // BRAIN HQ + its plateau camera space
        return true;
      };
      const spots: [number, number, number][] = [];
      for (let i = 0; i < 600 && spots.length < 64; i++) { const x = -14 + 28 * h1(i * 3 + 1), z = -13 + 16 * h1(i * 3 + 2); if (ok(x, z)) spots.push([x, z, 0.6 + 0.8 * h1(i * 3 + 5)]); }
      for (const s of [[-4.75, -0.2, 1.0], [-2.25, -1.35, 0.8], [-1.95, -3.0, 1.1], [-5.6, -1.9, 1.2], [3.6, 0.9, 1.0], [-0.6, -2.9, 0.7]] as [number, number, number][]) spots.push(s);
      const mats: THREE.Matrix4[] = [], cols: THREE.Color[] = [];
      for (const [x, z, s] of spots) {
        const n = 3 + Math.floor(h1(x * 7 + z) * 4);
        for (let k = 0; k < n; k++) {
          const a = (k / n) * TAU + h1(k + x), d = k === 0 ? 0 : 0.12 * s, r = (k === 0 ? 0.13 : 0.08 + 0.04 * h1(k + z)) * s;
          const px = x + d * Math.cos(a), pz = z + d * Math.sin(a), py = gy(px, pz) + r * 0.78 + (k === 0 ? 0.05 * s : 0);
          mats.push(new THREE.Matrix4().compose(v3(px, py, pz), new THREE.Quaternion(), v3(r, r * 0.92, r)));
          cols.push(C(["#ffd84a", "#ffe066", "#f8c838", "#ffea80"][(k + Math.round(Math.abs(x) * 3)) & 3]));
        }
      }
      const im = new THREE.InstancedMesh(new THREE.SphereGeometry(1, 18, 12), lmat("plain", { color: "#ffffff", spec: 0.55, shin: 70, glow: 0.18, rim: [0.35, 0.25, 0.05] }), mats.length);
      mats.forEach((m, i) => { im.setMatrixAt(i, m); im.setColorAt(i, cols[i]); });
      im.castShadow = true; im.receiveShadow = true; G.add(im);
      const fl: THREE.Matrix4[] = [];
      for (let i = 0; i < 400 && fl.length < 110; i++) {
        const x = -9 + 15 * h1(i * 5 + 50), z = -7 + 9.5 * h1(i * 5 + 51);
        if (!ok(x, z)) continue;
        fl.push(new THREE.Matrix4().compose(v3(x, gy(x, z) + 0.06, z), new THREE.Quaternion().setFromEuler(new THREE.Euler(0, h1(i) * 6, 0)), v3(1, 1, 1)));
      }
      const fg = merge([new THREE.CylinderGeometry(0.006, 0.008, 0.12, 5), at(new THREE.SphereGeometry(0.035, 10, 6).scale(1, 0.45, 1), 0, 0.06, 0), at(new THREE.SphereGeometry(0.014, 8, 6), 0, 0.075, 0)].map((g) => { g.deleteAttribute("uv"); return g; }));
      const fm = new THREE.InstancedMesh(fg, lmat("plain", { color: "#fff0f4", spec: 0.3, glow: 0.2 }), fl.length);
      fl.forEach((m, i) => fm.setMatrixAt(i, m)); fm.castShadow = false; G.add(fm);
    }
    // ================= FOOT HQ: a red-brick sorting office =================
    {
      const H = FOOTHQ, w = H.x1 - H.x0, dpt = H.z1 - H.z0, cx = (H.x0 + H.x1) / 2, cz = (H.z0 + H.z1) / 2, zf = H.z1;
      const bt = brickTex().clone(); bt.wrapS = bt.wrapT = THREE.RepeatWrapping; bt.needsUpdate = true;
      const body = new THREE.BoxGeometry(w, H.h, dpt);
      { const p = body.attributes.position as THREE.BufferAttribute, n = body.attributes.normal as THREE.BufferAttribute, uv = body.attributes.uv as THREE.BufferAttribute;
        for (let i = 0; i < p.count; i++) { const ax = Math.abs(n.getX(i)) > 0.5; uv.setXY(i, (ax ? p.getZ(i) : p.getX(i)) * 1.25, (p.getY(i) + H.h / 2) * 1.25); } }
      G.add(mesh(body, lmat("plain", { map: bt, spec: 0.08, shin: 12, glow: 0.04 }), cx, H.h / 2, cz));
      const stone = lmat("plain", { color: "#ecdfc6", spec: 0.1, glow: 0.06 });
      G.add(mesh(merge([at(new THREE.BoxGeometry(w + 0.06, 0.12, dpt + 0.06), cx, 0.06, cz), at(new THREE.BoxGeometry(w + 0.1, 0.08, dpt + 0.1), cx, H.h - 0.02, cz),
        at(new THREE.BoxGeometry(w + 0.02, 0.22, 0.08), cx, H.h + 0.13, zf - 0.06), at(new THREE.BoxGeometry(w + 0.02, 0.22, 0.08), cx, H.h + 0.13, H.z0 + 0.04),
        at(new THREE.BoxGeometry(0.08, 0.22, dpt - 0.16), H.x0 + 0.04, H.h + 0.13, cz), at(new THREE.BoxGeometry(0.08, 0.22, dpt - 0.16), H.x1 - 0.04, H.h + 0.13, cz),
        at(new THREE.BoxGeometry(w + 0.12, 0.05, 0.12), cx, H.h + 0.265, zf - 0.06)].map((g) => { g.deleteAttribute("uv"); return g; })), stone));
      G.add(mesh(new THREE.BoxGeometry(w - 0.12, 0.05, dpt - 0.12), lmat("plain", { color: "#5a4650" }), cx, H.h + 0.03, cz));
      G.add(mesh(merge([at(rbox(0.26, 0.55, 0.26, 0.02), H.x0 + 0.35, H.h + 0.3, H.z0 + 0.35), at(rbox(0.32, 0.06, 0.32, 0.02), H.x0 + 0.35, H.h + 0.6, H.z0 + 0.35)].map((g) => { g.deleteAttribute("uv"); return g; })), lmat("plain", { color: "#b84a34", spec: 0.1 })));
      { // the FOOT weathervane
        const vx = H.x1 - 0.35, vz = cz, metal = lmat("metal", { color: "#c8a060", spec: 0.8, shin: 80 });
        G.add(mesh(rodGeo(v3(vx, H.h, vz), v3(vx, H.h + 0.75, vz), 0.012, 6), metal));
        this.vane.position.set(vx, H.h + 0.68, vz); G.add(this.vane);
        const parts: THREE.BufferGeometry[] = [new THREE.SphereGeometry(1, 16, 10).scale(0.09, 0.055, 0.012).translate(0.1, 0, 0), at(new THREE.BoxGeometry(0.34, 0.01, 0.01), -0.08, 0, 0), at(new THREE.ConeGeometry(0.035, 0.07, 4), -0.27, 0, 0, 0, 0, Math.PI / 2)];
        for (let k = 0; k < 5; k++) parts.push(at(new THREE.SphereGeometry(0.022 - k * 0.002, 8, 6), 0.2 + 0.006 * k, 0.05 - 0.024 * k, 0));
        this.vane.add(mesh(merge(parts.map((g) => { g.deleteAttribute("uv"); return g; })), metal));
        G.add(mesh(merge([rodGeo(v3(-0.18, 0, 0), v3(0.18, 0, 0), 0.006, 5), rodGeo(v3(0, 0, -0.18), v3(0, 0, 0.18), 0.006, 5)]), metal, vx, H.h + 0.5, vz));
      }
      { // the round enamel FOOT sign: its face EXACTLY at story SIGN_L (portal 0 lands on it)
        const [sx, sy, sz] = SIGN_L, R0 = SIGN_D / 2;
        G.add(mesh(new THREE.CylinderGeometry(R0 + 0.012, R0 + 0.012, 0.022, 64).rotateX(Math.PI / 2), lmat("plain", { color: "#1c1420" }), sx, sy, sz - 0.0125));
        const face = new THREE.Mesh(new THREE.CircleGeometry(R0 + 0.01, 96), lmat("plain", { map: footSignTex(), spec: 0.45, shin: 60, glow: 0.14 }));
        face.position.set(sx, sy, sz); face.frustumCulled = false; G.add(face);
        G.add(mesh(merge([rodGeo(v3(sx, sy + R0 + 0.01, sz - 0.012), v3(sx, sy + R0 + 0.1, zf + 0.01), 0.008, 6), at(new THREE.BoxGeometry(0.1, 0.03, 0.02), sx, sy + R0 + 0.1, zf + 0.01)].map((g) => { g.deleteAttribute("uv"); return g; })), lmat("metal", { color: "#3a3440" })));
      }
      { // the "FOOT HQ" fascia board over the door
        const dk = lmat("plain", { color: "#1d3c2e" });
        G.add(mesh(new THREE.BoxGeometry(0.72, 0.18, 0.03), [dk, dk, dk, dk, lmat("plain", { map: fasciaTex(), spec: 0.3, glow: 0.12 }), dk], -2.98, 0.86, zf + 0.016));
      }
      { // the door (inset frame, recessed green door), a stone step, the doormat, a carriage lamp
        const dx = FOOT_DOOR_AT[0] - LINE[0], dw = 0.32, dh = 0.62;
        G.add(mesh(merge([at(new THREE.BoxGeometry(0.04, dh + 0.04, 0.05), dx - dw / 2 - 0.02, (dh + 0.04) / 2, zf + 0.005), at(new THREE.BoxGeometry(0.04, dh + 0.04, 0.05), dx + dw / 2 + 0.02, (dh + 0.04) / 2, zf + 0.005),
          at(new THREE.BoxGeometry(dw + 0.08, 0.05, 0.05), dx, dh + 0.035, zf + 0.005)].map((g) => { g.deleteAttribute("uv"); return g; })), stone));
        G.add(mesh(new THREE.PlaneGeometry(dw, dh), lmat("plain", { map: doorTex(), spec: 0.2, glow: 0.06, alphaTest: 0.5 }), dx, dh / 2, zf + 0.004, false));
        G.add(mesh(rbox(dw + 0.16, 0.04, 0.16, 0.01), stone, dx, 0.02, zf + 0.08));
        const mt = mesh(new THREE.PlaneGeometry(0.42, 0.21), lmat("plain", { map: matTex(), spec: 0.05, alphaTest: 0.5 }), dx, 0.006, zf + 0.36, false); mt.rotation.x = -Math.PI / 2; G.add(mt);
        G.add(mesh(merge([at(rbox(0.07, 0.11, 0.07, 0.01), dx - 0.3, 0.72, zf + 0.06), at(new THREE.BoxGeometry(0.02, 0.02, 0.06), dx - 0.3, 0.66, zf + 0.03)].map((g) => { g.deleteAttribute("uv"); return g; })), lmat("metal", { color: "#2a2a30" })));
        const bulb = new THREE.Mesh(new THREE.SphereGeometry(0.03, 12, 8), new THREE.MeshBasicMaterial({ color: new THREE.Color(2.2, 1.6, 0.7) }));
        bulb.position.set(dx - 0.3, 0.72, zf + 0.098); bulb.layers.set(NOINK); G.add(bulb);
      }
      { // the wall PORT where the cable comes out (a brass flange)
        const p0 = CP[0];
        G.add(mesh(new THREE.TorusGeometry(CR + 0.022, 0.026, 10, 32), lmat("metal", { color: "#e0b060", spec: 0.9, shin: 90 }), p0[0] - LINE[0], p0[1] - LINE[1], zf + 0.02));
        G.add(mesh(new THREE.CylinderGeometry(CR + 0.07, CR + 0.07, 0.02, 32).rotateX(Math.PI / 2), lmat("metal", { color: "#c89040", spec: 0.8 }), p0[0] - LINE[0], p0[1] - LINE[1], zf + 0.01));
      }
      { // the pigeonhole window + a flower box of little pink TOENAIL flowers
        const wx = -3.82, wy = 0.66, ww = 0.5, wh = 0.5;
        G.add(mesh(new THREE.PlaneGeometry(ww, wh), lmat("plain", { map: pigeonTex(), spec: 0.6, shin: 80, glow: 0.3 }), wx, wy, zf + 0.003, false));
        G.add(mesh(merge([at(new THREE.BoxGeometry(ww + 0.08, 0.05, 0.08), wx, wy - wh / 2 - 0.02, zf + 0.03), at(new THREE.BoxGeometry(ww + 0.06, 0.04, 0.05), wx, wy + wh / 2 + 0.02, zf + 0.02),
          at(new THREE.BoxGeometry(0.04, wh, 0.05), wx - ww / 2 - 0.02, wy, zf + 0.02), at(new THREE.BoxGeometry(0.04, wh, 0.05), wx + ww / 2 + 0.02, wy, zf + 0.02)].map((g) => { g.deleteAttribute("uv"); return g; })), stone));
        G.add(mesh(rbox(ww + 0.04, 0.09, 0.12, 0.015), lmat("wood", { color: "#3a7a52" }), wx, wy - wh / 2 - 0.1, zf + 0.08));
        const st: THREE.BufferGeometry[] = [], nails: THREE.BufferGeometry[] = [];
        for (let k = 0; k < 6; k++) { const x = wx - 0.21 + k * 0.084; st.push(at(new THREE.CylinderGeometry(0.004, 0.004, 0.08, 4), x, wy - wh / 2 - 0.02, zf + 0.08)); nails.push(at(new THREE.SphereGeometry(0.026, 10, 8).scale(1, 1.25, 0.45), x, wy - wh / 2 + 0.035, zf + 0.08, 0.3, 0, (k - 2.5) * 0.12)); }
        G.add(mesh(merge(st.map((g) => { g.deleteAttribute("uv"); return g; })), lmat("plain", { color: "#3a8a3a" })));
        G.add(mesh(merge(nails.map((g) => { g.deleteAttribute("uv"); return g; })), lmat("plain", { color: "#ffb8c8", spec: 0.7, shin: 80, glow: 0.15 })));
      }
      { // the upper window (warm light) right of the sign
        const wx = -2.92, wy = 1.42;
        G.add(mesh(new THREE.PlaneGeometry(0.26, 0.32), lmat("plain", { map: upWinTex(), spec: 0.4, glow: 0.7 }), wx, wy, zf + 0.003, false));
        G.add(mesh(merge([at(new THREE.BoxGeometry(0.34, 0.04, 0.07), wx, wy - 0.18, zf + 0.025), at(new THREE.BoxGeometry(0.32, 0.03, 0.04), wx, wy + 0.18, zf + 0.02),
          at(new THREE.BoxGeometry(0.03, 0.34, 0.04), wx - 0.145, wy, zf + 0.02), at(new THREE.BoxGeometry(0.03, 0.34, 0.04), wx + 0.145, wy, zf + 0.02)].map((g) => { g.deleteAttribute("uv"); return g; })), stone));
      }
      { // the clothesline with a drying striped SOCK (gag): from the building's right corner to a little post
        const a = v3(H.x1 + 0.02, 1.22, zf - 0.25), b = v3(-1.95, 1.12, -0.95);
        const wood = lmat("wood", { color: "#9a6a3a" });
        G.add(mesh(merge([rodGeo(v3(b.x, gy(b.x, b.z), b.z), v3(b.x, b.y + 0.06, b.z), 0.02, 8), rodGeo(v3(b.x - 0.08, b.y + 0.03, b.z), v3(b.x + 0.08, b.y + 0.03, b.z), 0.012, 6)]), wood));
        const pts: THREE.Vector3[] = []; for (let i = 0; i <= 16; i++) { const u = i / 16; pts.push(a.clone().lerp(b, u).add(v3(0, -0.07 * Math.sin(Math.PI * u), 0))); }
        G.add(mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), 24, 0.004, 4), lmat("plain", { color: "#f4eadc" }), 0, 0, 0, false));
        const sp = a.clone().lerp(b, 0.5).add(v3(0, -0.07, 0));
        this.sock.position.copy(sp); G.add(this.sock);
        const sc = [v3(0, -0.01, 0), v3(0, -0.14, 0), v3(0.02, -0.2, 0), v3(0.09, -0.23, 0)];
        const tube = new THREE.TubeGeometry(new THREE.CatmullRomCurve3(sc), 16, 0.035, 10);
        const col: number[] = [], tp = tube.attributes.position as THREE.BufferAttribute;
        for (let i = 0; i < tp.count; i++) { const c = Math.floor(-tp.getY(i) / 0.035) % 2 === 0 ? C("#e8473a") : C("#fbf2e0"); col.push(c.r, c.g, c.b); }
        tube.setAttribute("color", new THREE.Float32BufferAttribute(col, 3));
        this.sock.add(mesh(tube, lmat("plain", { vc: true, spec: 0.1, glow: 0.08 })));
        this.sock.add(mesh(merge([at(new THREE.BoxGeometry(0.012, 0.045, 0.02), -0.025, 0, 0), at(new THREE.BoxGeometry(0.012, 0.045, 0.02), 0.025, 0, 0)]), lmat("wood", { color: "#d8b070" })));
      }
      { // the MESSAGE STOP flag + a red postbox
        const px = -2.38, pz = -0.62;
        G.add(mesh(rodGeo(v3(px, 0, pz), v3(px, 0.72, pz), 0.018, 8), lmat("metal", { color: "#9aa4b0" })));
        const s = mesh(new THREE.CircleGeometry(0.17, 40), lmat("plain", { map: roadTex(2), alphaTest: 0.5, spec: 0.3, glow: 0.12, side: THREE.DoubleSide }), px, 0.8, pz + 0.022, false); G.add(s);
        this.wobblers.push({ o: s, base: s.rotation.clone(), k: 0.2 });
        const pb = new THREE.Group(); pb.position.set(-4.5, 0, -0.05); G.add(pb);
        pb.add(mesh(merge([new THREE.CylinderGeometry(0.14, 0.15, 0.62, 20).translate(0, 0.31, 0), new THREE.SphereGeometry(0.14, 20, 10, 0, TAU, 0, Math.PI / 2).translate(0, 0.62, 0)].map((g) => { g.deleteAttribute("uv"); return g; })), lmat("plain", { color: "#d8302a", spec: 0.5, shin: 60 })));
        pb.add(mesh(new THREE.BoxGeometry(0.16, 0.025, 0.03), lmat("plain", { color: "#1c1420" }), 0, 0.5, 0.135));
      }
    }
    // ================= the signposts =================
    {
      const wood = lmat("wood", { color: "#9a6a3a" });
      const sp = new THREE.Group(); sp.position.set(-1.6, gy(-1.6, -1.3), -1.3); sp.rotation.y = 0.12; G.add(sp);
      sp.add(mesh(rodGeo(v3(0, 0, 0), v3(0, 1.2, 0), 0.03, 8), wood));
      const board = (i: number, x: number, y: number, rz: number, k: number) => {
        const b = mesh(new THREE.PlaneGeometry(0.62, 0.155), lmat("plain", { map: postTex(i), alphaTest: 0.5, spec: 0.1, glow: 0.1, side: THREE.DoubleSide }), x, y, 0.035, false);
        b.rotation.z = rz; sp.add(b); this.wobblers.push({ o: b, base: b.rotation.clone(), k });
      };
      board(0, 0.26, 1.06, 0.1, 0.35); board(1, -0.24, 0.85, -0.04, 0.3);
      // PLEASE DO NOT SIT ON THE NERVE (right beside the squeeze: rattled by the crush)
      const ns = new THREE.Group(); ns.position.set(1.62, 0, -0.95); G.add(ns);
      ns.add(mesh(rodGeo(v3(0, 0, 0), v3(0, 0.62, 0), 0.016, 8), lmat("metal", { color: "#9aa4b0" })));
      ns.add(mesh(new THREE.PlaneGeometry(0.34, 0.34), lmat("plain", { map: roadTex(1), alphaTest: 0.5, spec: 0.2, glow: 0.1, side: THREE.DoubleSide }), 0, 0.74, 0.02, false));
      this.wobblers.push({ o: ns, base: ns.rotation.clone(), k: 1.2 });
      const sl = new THREE.Group(); sl.position.set(2.9, gy(2.9, -2.3), -2.3); sl.rotation.y = -0.35; G.add(sl);
      sl.add(mesh(rodGeo(v3(0, 0, 0), v3(0, 0.85, 0), 0.016, 8), lmat("metal", { color: "#9aa4b0" })));
      sl.add(mesh(new THREE.CircleGeometry(0.16, 40), lmat("plain", { map: roadTex(0), alphaTest: 0.5, spec: 0.3, glow: 0.12, side: THREE.DoubleSide }), 0, 0.95, 0.02, false));
      const tk = new THREE.Group(); tk.position.set(-4.85, 0, 0.2); tk.rotation.y = 0.35; G.add(tk);
      tk.add(mesh(rodGeo(v3(0, 0, 0), v3(0, 0.6, 0), 0.016, 8), lmat("metal", { color: "#9aa4b0" })));
      tk.add(mesh(new THREE.PlaneGeometry(0.34, 0.34), lmat("plain", { map: roadTex(3), alphaTest: 0.5, spec: 0.2, glow: 0.1, side: THREE.DoubleSide }), 0, 0.72, 0.02, false));
    }
    // ================= the TRESTLES (wooden A-frames, green-glass insulators) =================
    {
      const wood = lmat("wood", { color: "#a87444", spec: 0.15 }), glass = lmat("plain", { color: "#5ad0a0", spec: 0.9, shin: 100, glow: 0.35 });
      const frame = merge([rodGeo(v3(-0.13, 0, 0), v3(-0.03, 1, 0), 0.016, 6), rodGeo(v3(0.13, 0, 0), v3(0.03, 1, 0), 0.016, 6), at(new THREE.BoxGeometry(0.3, 0.035, 0.04), 0, 0.97, 0), at(new THREE.BoxGeometry(0.2, 0.02, 0.025), 0, 0.45, 0)].map((g) => { g.deleteAttribute("uv"); return g; }));
      const ins = merge([new THREE.CylinderGeometry(0.05, 0.035, 0.035, 14).translate(0, 0.018, 0), new THREE.TorusGeometry(0.045, 0.008, 6, 16).rotateX(Math.PI / 2).translate(0, 0.03, 0)].map((g) => { g.deleteAttribute("uv"); return g; }));
      for (let d = 0.55; d < HQ_S * CABLE_LEN - 0.3; d += 1.05) {
        if (Math.abs(d - D_SQ) < 0.75) continue;
        const s = d / CABLE_LEN, p = restAt(s), pa = restAt(s - 0.004), pb = restAt(s + 0.004);
        const lx = p[0] - LINE[0], lz = p[2] - LINE[2], top = p[1] - CR - LINE[1], base = gy(lx, lz), h = top - 0.035 - base;
        if (h < 0.06) continue;
        const g = new THREE.Group(); g.position.set(lx, base, lz); g.rotation.y = Math.atan2(pb[0] - pa[0], pb[2] - pa[2]) + Math.PI / 2; G.add(g);
        const fm = mesh(frame, wood); fm.scale.set(1, h, 1); g.add(fm);
        g.add(mesh(ins, glass, 0, h, 0));
        this.trestles.push({ g, d, base });
      }
    }
    // ================= the CABLE (tube rebuilt per frame while it deforms) =================
    {
      const n = RINGS.length, nv = n * (SEGS + 1), S = new Float32Array(nv), A = new Float32Array(nv), I: number[] = [];
      for (let i = 0; i < n; i++) for (let k = 0; k <= SEGS; k++) { S[i * (SEGS + 1) + k] = RINGS[i].d; A[i * (SEGS + 1) + k] = Math.cos((k / SEGS) * TAU); }
      for (let i = 0; i < n - 1; i++) for (let k = 0; k < SEGS; k++) { const a = i * (SEGS + 1) + k, b = a + 1, c = a + SEGS + 1, d = c + 1; I.push(a, b, c, b, d, c); }
      const g = new THREE.BufferGeometry();
      this.cpos = new THREE.BufferAttribute(new Float32Array(nv * 3), 3); this.cnor = new THREE.BufferAttribute(new Float32Array(nv * 3), 3);
      this.cpos.setUsage(THREE.DynamicDrawUsage); this.cnor.setUsage(THREE.DynamicDrawUsage);
      g.setAttribute("position", this.cpos); g.setAttribute("normal", this.cnor); g.setAttribute("aS", new THREE.BufferAttribute(S, 1)); g.setAttribute("aA", new THREE.BufferAttribute(A, 1)); g.setIndex(I);
      this.cable = new THREE.Mesh(g, cableMat()); this.cable.castShadow = true; this.cable.receiveShadow = true; this.cable.frustumCulled = false;
      this.root.add(this.cable);
      this.buildCable(2, 0, 0, 0);
    }
    // ================= the BUTT: a gigantic cartoon pair of jeans (+ a bit of striped tee) =================
    {
      const dm = lmat("plain", { map: denimTex(), spec: 0.12, shin: 14, rim: [0.25, 0.3, 0.45], glow: 0.14 });
      const planar = (g: THREE.BufferGeometry) => { const p = g.attributes.position as THREE.BufferAttribute, uv: number[] = []; for (let i = 0; i < p.count; i++) uv.push(p.getX(i) / DENIM_W + 0.5, p.getY(i) / DENIM_H); g.setAttribute("uv", new THREE.Float32BufferAttribute(uv, 2)); return g; };
      const B = this.buttBody; this.butt.add(B); this.butt.position.set(BUTT_AT[0], Y_SKY + 10, BUTT_AT[2]); this.root.add(this.butt);
      for (const sx of [-1, 1]) { const g = new THREE.SphereGeometry(1, 64, 44); g.scale(0.69, 0.82, 0.74); g.translate(sx * 0.62, 0.82, 0); B.add(mesh(planar(g), dm)); }
      const wg = rbox(2.62, 1.9, 1.2, 0.5, 5); wg.translate(0, 1.72, -0.14); B.add(mesh(planar(wg), dm));
      const loops: THREE.BufferGeometry[] = [];
      for (const x of [-1.2, -0.45, 0.45, 1.2]) loops.push(at(rbox(0.11, 0.36, 0.06, 0.02), x, 2.49, 0.47));
      B.add(mesh(planar(merge(loops)), dm));
      const tt = teeTex().clone(); tt.wrapS = tt.wrapT = THREE.RepeatWrapping; tt.repeat.set(3, 3); tt.needsUpdate = true;
      const tee = new THREE.CylinderGeometry(1.22, 1.28, 3.4, 40, 1, true); tee.scale(1, 1, 0.48); tee.translate(0, 2.6 + 1.7, -0.14);
      B.add(mesh(tee, lmat("plain", { map: tt, spec: 0.05, side: THREE.DoubleSide })));
    }
    this.root.traverse((o) => { o.frustumCulled = false; });
  }

  /** rebuild the tube vertices from the deformed centreline (fl: flattening, jam, writhe via id/t) */
  private buildCable(id: number, t: number, fl: number, jam: number) {
    const n = RINGS.length, P = this.cpos.array as Float32Array, N = this.cnor.array as Float32Array;
    const cs = new Float32Array(n * 3), as = new Float32Array(n), bs = new Float32Array(n);
    const freak = id === 2 && lineAt(id, t).freak > 0;
    for (let i = 0; i < n; i++) {
      const r = RINGS[i], d = r.d;
      let cx = r.p.x, cy = r.p.y, cz = r.p.z, a = CR, b = CR;
      if ((Math.abs(d - D_SQ) < 2.4 && (fl !== 0 || jam > 0)) || freak) {
        const f = deformAt(d, fl, jam, t), w = freak ? writheD(id, t, Math.max(0, d)) : [0, 0, 0];
        a = CR * f.ry; b = CR * f.rx;
        cx += w[0]; cy += w[1] - f.drop - (CR - a); cz += w[2];
      }
      cs[i * 3] = cx; cs[i * 3 + 1] = cy; cs[i * 3 + 2] = cz; as[i] = a; bs[i] = b;
    }
    const T = this.tv, U = this.tv2, V = this.tv3;
    for (let i = 0; i < n; i++) {
      const i0 = Math.max(0, i - 1), i1 = Math.min(n - 1, i + 1);
      T.set(cs[i1 * 3] - cs[i0 * 3], cs[i1 * 3 + 1] - cs[i0 * 3 + 1], cs[i1 * 3 + 2] - cs[i0 * 3 + 2]).normalize();
      U.copy(RINGS[i].u).addScaledVector(T, -RINGS[i].u.dot(T)).normalize();
      V.crossVectors(T, U).normalize();
      const a = as[i], b = bs[i];
      for (let k = 0; k <= SEGS; k++) {
        const th = (k / SEGS) * TAU, c = Math.cos(th), s = Math.sin(th), j = (i * (SEGS + 1) + k) * 3;
        P[j] = cs[i * 3] + U.x * a * c + V.x * b * s; P[j + 1] = cs[i * 3 + 1] + U.y * a * c + V.y * b * s; P[j + 2] = cs[i * 3 + 2] + U.z * a * c + V.z * b * s;
        let nx = (U.x * c) / a + (V.x * s) / b, ny = (U.y * c) / a + (V.y * s) / b, nz = (U.z * c) / a + (V.z * s) / b; const l = Math.hypot(nx, ny, nz) || 1;
        nx /= l; ny /= l; nz /= l; N[j] = nx; N[j + 1] = ny; N[j + 2] = nz;
      }
    }
    this.cpos.needsUpdate = true; this.cnor.needsUpdate = true;
  }

  /** the light stripe's travelled distance downstream of the squeeze (stops while squished, races in the freak-out):
   *  integrated from the shot start, pure function of t */
  private phaseDn(id: number, t: number) {
    const key = Math.round(t * FPS * 8);
    const hit = this.phaseCache.get(key);
    if (hit !== undefined) return hit;
    const t0 = SHOTS[1].a / FPS - 1, dt = 1 / 120;
    let ph = 0;
    for (let x = t0; x < t; x += dt) { const L = lineAt(id, x), h = Math.min(dt, t - x); ph += 1.5 * (1 - L.squish) * (1 + 2.0 * L.freak) * h; }
    if (this.phaseCache.size > 4000) this.phaseCache.clear();
    this.phaseCache.set(key, ph);
    return ph;
  }

  update(id: number, t: number, _f: number, _cam: THREE.PerspectiveCamera) {
    this.root.visible = SHOTS[id - 1].place === "line";
    if (!this.root.visible) return;
    if (DEBUG_CAM) { const d = DEBUG_CAM[_f]; if (d) { _cam.position.set(...Li(...d[0])); _cam.lookAt(...Li(...d[1])); _cam.fov = d[2]; _cam.updateProjectionMatrix(); _cam.updateMatrixWorld(); } }
    LU.uT.value = t; refreshTint([2.0, 1.6, 1.15], 0.6);
    const L = lineAt(id, t);
    // ---- the cable ----
    const fl = flatK(id, t), active = Math.abs(fl) > 1e-4 || L.jam > 1e-4 || L.freak > 0;
    if (active) { this.buildCable(id, t, fl, L.jam); this.cableStatic = false; }
    else if (!this.cableStatic) { this.buildCable(id, t, 0, 0); this.cableStatic = true; }
    CU.uSq.value = D_SQ; CU.uCT.value = t;
    CU.uFlowUp.value = 1.5 * t;
    CU.uFlowDn.value = this.phaseDn(id, t);
    const tDark = W.crush + 0.12, tLit = W.gone - 0.05;
    CU.uDarkF.value = id === 2 && t > tDark ? 7 * (t - tDark) : -99;
    CU.uLitF.value = id === 2 && t > tLit ? 9 * (t - tLit) : -99;
    CU.uFreak.value = L.freak * (0.6 + 0.4 * L.random);
    CU.uFlare.value = id === 2 ? 0.9 * sm((t - tLit) / 0.2) * Math.exp(-Math.max(0, t - tLit - 0.2) / 0.6) + 0.3 * L.freak + 0.2 * L.stampede : 0;
    // ---- the butt ----
    const by = buttY(id, t);
    this.butt.visible = by < Y_SKY + 5;
    const tau = t - T_HIT;
    const sq = id === 2 && tau > 0 && L.lift <= 0 ? 0.07 * Math.exp(-tau / 0.22) * Math.cos(tau * 17) : 0;
    const st = L.lift > 0 ? 0.045 * Math.sin(Math.PI * cl01(L.lift * 3)) : 0;
    this.butt.position.set(BUTT_AT[0], by, BUTT_AT[2]);
    this.buttBody.scale.set(1 + sq * 0.6 - st * 0.4, 1 - sq + st, 1 + sq * 0.4);
    this.butt.rotation.z = 0.025 * Math.sin(t * 0.9) * (1 - L.squish);
    // ---- trestles + signs: the crush wobble, the spring rattle, the freak-out rattle ----
    const kick = (tt: number) => (id === 2 && t > tt ? wig(t - tt, 26, 0.32) : 0);
    for (const tr of this.trestles) {
      const x = tr.d - D_SQ, near = Math.exp(-Math.abs(x) / 1.2);
      const w = near * (0.14 * kick(T_HIT) + 0.1 * kick(W.gone)) + L.freak * near * 0.07 * Math.sin(t * 31 + tr.d * 7);
      tr.g.rotation.x = w; tr.g.rotation.z = 0.5 * w * Math.sin(tr.d * 3);
      tr.g.position.y = tr.base + L.freak * near * 0.015 * Math.abs(Math.sin(t * 27 + tr.d * 5));
    }
    for (const wb of this.wobblers) { const w = wb.k * (0.1 * kick(T_HIT) + 0.06 * kick(W.gone) + 0.03 * L.freak * Math.sin(t * 23)); wb.o.rotation.set(wb.base.x, wb.base.y, wb.base.z + w); }
    // ---- life: the sock sways, the weathervane turns, blood cells drift down the creek ----
    this.sock.rotation.z = 0.12 * Math.sin(t * 1.7) + 0.4 * kick(T_HIT);
    this.sock.rotation.x = 0.06 * Math.sin(t * 1.3 + 1);
    this.vane.rotation.y = 0.6 + 0.35 * Math.sin(t * 0.7) + 2.5 * L.freak * Math.sin(t * 3);
    for (let i = 0; i < this.cellD.length; i++) {
      const c = this.cellD[i], u = (c.u + c.sp * t * 3) % 1;
      const p = this.creekC.getPointAt(u), tg = this.creekC.getTangentAt(u);
      const x = p.x - tg.z * c.off, z = p.z + tg.x * c.off, y = groundY(LINE[0] + x, LINE[2] + z) - LINE[1] + 0.075 + 0.01 * Math.sin(t * 3 + i);
      const fade = sm(u / 0.03) * sm((1 - u) / 0.03);
      this.q.setFromEuler(this.e.set(0.4 * Math.sin(t * 1.3 + i), c.r + t * 0.8, 0.3 * Math.cos(t + i)));
      this.m4.compose(this.tv.set(x, y, z), this.q, this.tv2.setScalar(fade));
      this.cells.setMatrixAt(i, this.m4);
    }
    this.cells.instanceMatrix.needsUpdate = true;
  }
}
