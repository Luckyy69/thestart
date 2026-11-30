// OWNER: agent b (interior). THE THREE CANALS: glossy, translucent aqua water-slide tubes (a cartoon water park): a thick
// opaque-ish FLUID core (ink contour from the ink pass) with scrolling streak dashes that ride the fluid phase, a sloshing
// radius wave, an outer GLASS shell (fresnel rim, NOINK), chunky collar rings, cartoon gloss streaks, sticker plates
// "LOOP A / B / C", bubbles riding the fluid. The vestibule sac behind the ampulla joins the three loops with short pipes.
import * as THREE from "three";
import { NOINK } from "../bridge/ink";
import { twoTone } from "../bridge/shade";
import { ctex } from "../bridge/paint";
import { LOOPS, CANAL_R, AMP_R, EAR, V3, earAt, FPS } from "./story";
import { loopAt, AMP_AT } from "./body_geo";
import { Batch, glassMat } from "./body_mat";
import { cl01, hash, TAU, sm } from "./body_kit";
import { plateTex } from "./body_tex";

const V = (a: V3) => new THREE.Vector3(a[0], a[1], a[2]);
const FLUID_R = CANAL_R * 0.84;

type Uni = { uPhase: { value: number }; uWave: { value: number }; uWaveN: { value: number }; uFlow: { value: number }; uLen: { value: number }; uSeed: { value: number }; uGlint: { value: number }; uGlintK: { value: number } };
const mkUni = (len: number, seed: number, waveN: number): Uni => ({ uPhase: { value: 0 }, uWave: { value: 0 }, uWaveN: { value: waveN }, uFlow: { value: 0 }, uLen: { value: len }, uSeed: { value: seed }, uGlint: { value: 0 }, uGlintK: { value: 0 } });

const fluidMat = (u: Uni, base: string, emi: string) => {
  const m = new THREE.MeshPhongMaterial({ color: base, specular: new THREE.Color(0.9, 0.97, 1), shininess: 95, emissive: new THREE.Color(emi) });
  twoTone(m);
  const prev = m.onBeforeCompile;
  m.onBeforeCompile = (sh, r) => {
    prev.call(m, sh, r);
    Object.assign(sh.uniforms, u);
    sh.vertexShader = sh.vertexShader
      .replace("#include <common>", "#include <common>\nattribute vec2 aSA; attribute vec3 aDir; varying vec2 vSA; uniform float uPhase; uniform float uWave; uniform float uWaveN;")
      .replace("#include <begin_vertex>", "#include <begin_vertex>\n vSA = aSA; transformed += aDir * (uWave * sin((aSA.x - uPhase) * 6.2831853 * uWaveN));");
    sh.fragmentShader = sh.fragmentShader
      .replace("#include <common>", "#include <common>\nvarying vec2 vSA; uniform float uPhase; uniform float uFlow; uniform float uLen; uniform float uSeed; uniform float uGlint; uniform float uGlintK;")
      .replace("#include <color_fragment>", `#include <color_fragment>
      {
        float ang = vSA.y / 6.2831853; float lanes = 7.0;
        float lane = floor(ang * lanes); float lf = fract(ang * lanes);
        float lh = fract(sin(lane * 12.9898 + uSeed) * 43758.5453); float lh2 = fract(sin(lane * 78.233 + uSeed * 1.7) * 12345.678);
        float u = (vSA.x - uPhase) * uLen;
        float d = fract(u * (0.55 + 0.6 * lh) + lh2 * 9.0);
        float lenK = 0.16 + 0.2 * lh2 + 0.4 * uFlow;
        float dash = smoothstep(0.0, 0.05, d) * (1.0 - smoothstep(lenK - 0.05, lenK, d));
        float lat = 1.0 - smoothstep(0.1, 0.34, abs(lf - 0.5) + 0.06 * sin(u * 3.0 + lane));
        float band = 0.5 + 0.5 * sin(u * 2.2 + lh * 6.0 + ang * 12.0);
        diffuseColor.rgb *= 0.9 + 0.14 * band;
        diffuseColor.rgb = mix(diffuseColor.rgb, vec3(0.82, 0.98, 1.0), dash * lat * (0.5 + 0.45 * uFlow));
        float g = exp(-pow((fract(vSA.x - uGlint + 0.5) - 0.5) * 12.0, 2.0));
        totalEmissiveRadiance += vec3(0.55, 0.8, 0.85) * g * uGlintK;
      }`);
  };
  m.customProgramCacheKey = () => "dzFluid1";
  return m;
};

/** a swept tube geometry (position, normal, aSA = (s, angle), aDir = radial unit) along sampled centres */
type Frame = { p: THREE.Vector3; T: THREE.Vector3; R: THREE.Vector3; B: THREE.Vector3 };
const framesFrom = (P: THREE.Vector3[], nrm: (i: number) => THREE.Vector3): Frame[] =>
  P.map((p, i) => {
    const a = P[Math.max(0, i - 1)], b = P[Math.min(P.length - 1, i + 1)], T = b.clone().sub(a).normalize();
    const B = nrm(i).clone().normalize(), R = new THREE.Vector3().crossVectors(T, B).normalize();
    if (R.lengthSq() < 0.5) R.set(1, 0, 0);
    const B2 = new THREE.Vector3().crossVectors(R, T).normalize();
    return { p, T, R, B: B2 };
  });
const tubeGeo = (F: Frame[], r: number, M = 18, s0 = 0, s1 = 1) => {
  const N = F.length, pos: number[] = [], sa: number[] = [], dir: number[] = [], idx: number[] = [];
  for (let i = 0; i < N; i++) {
    const f = F[i], s = s0 + (s1 - s0) * (i / (N - 1));
    for (let j = 0; j <= M; j++) {
      const th = (j / M) * TAU, c = Math.cos(th), sn = Math.sin(th);
      const dx = f.R.x * c + f.B.x * sn, dy = f.R.y * c + f.B.y * sn, dz = f.R.z * c + f.B.z * sn;
      pos.push(f.p.x + dx * r, f.p.y + dy * r, f.p.z + dz * r); sa.push(s, th); dir.push(dx, dy, dz);
    }
  }
  for (let i = 0; i < N - 1; i++) for (let j = 0; j < M; j++) {
    const a = i * (M + 1) + j, b = a + 1, c = (i + 1) * (M + 1) + j, d = c + 1;
    idx.push(a, b, c, b, d, c);
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute("aSA", new THREE.Float32BufferAttribute(sa, 2)); g.setAttribute("aDir", new THREE.Float32BufferAttribute(dir, 3));
  g.setIndex(idx); g.computeVertexNormals();
  return g;
};

const upN = (i: number) => (i % 1 === 0 ? new THREE.Vector3(0, 1, 0) : new THREE.Vector3(0, 1, 0));

type Tube = { fluid: THREE.Mesh; shell: THREE.Mesh; u: Uni };

export class Canals {
  root = new THREE.Group();
  private tubes: Tube[] = [];
  private sacTubes: Tube[] = [];
  private bubbles: THREE.InstancedMesh; private bub: { i: number; s: number; k: number; lat: number; sz: number; sp: number }[] = [];
  private specks: THREE.InstancedMesh; private spk: { x: number; y: number; z: number; sz: number; k: number }[] = [];
  private m4 = new THREE.Matrix4(); private q = new THREE.Quaternion(); private sc = new THREE.Vector3(); private ps = new THREE.Vector3();
  private lens: number[] = [];
  private duck = new THREE.Group();

  private addTube(F: Frame[], len: number, seed: number, fluidHex: string, emi: string, waveN: number, s0 = 0, s1 = 1, shellA = 0.2): Tube {
    const u = mkUni(len, seed, waveN);
    const fluid = new THREE.Mesh(tubeGeo(F, FLUID_R, 18, s0, s1), fluidMat(u, fluidHex, emi));
    fluid.castShadow = false; fluid.receiveShadow = true; fluid.frustumCulled = false;
    const shell = new THREE.Mesh(tubeGeo(F, CANAL_R, 18, s0, s1), glassMat("#cdf4ff", shellA, 0.55, "canal"));
    shell.layers.set(NOINK); shell.frustumCulled = false; shell.renderOrder = 5;
    this.root.add(fluid, shell);
    return { fluid, shell, u };
  }

  constructor() {
    const B = new Batch();
    const plateFace: THREE.Mesh[] = [];
    // ---- the three loops ----
    LOOPS.forEach((L, i) => {
      const len = TAU * L.r;
      // loop A: the bottom arc is inside the ampulla bulb (no tube there): start / stop where the tube meets the bulb wall
      let a0 = 0, a1 = 1;
      if (i === 0) { const ds = Math.asin(Math.min(0.99, (AMP_R * 0.93) / (2 * L.r))) * 2 / TAU; a0 = ds; a1 = 1 - ds; }
      const N = Math.round(160 * (a1 - a0)) + 2;
      const pts: THREE.Vector3[] = [];
      for (let k = 0; k < N; k++) pts.push(V(loopAt(i, a0 + (a1 - a0) * (k / (N - 1)))));
      const nv = new THREE.Vector3(...L.n);
      const F = framesFrom(pts, () => nv);
      const tb = this.addTube(F, len, 3.1 * (i + 1), i === 0 ? "#2fc4ee" : i === 1 ? "#4ab0f2" : "#34d0c4", i === 0 ? "#0b6a96" : i === 1 ? "#0d4f9a" : "#0a7468", i === 0 ? 7 : 5, a0, a1);
      this.tubes.push(tb); this.lens.push(len);
      // collars: chunky rings every ~0.85 m (yellow / coral / white), a rubber end-cap collar where the tube meets the bulb
      const nC = Math.round(len * (a1 - a0) / 0.85);
      for (let k = 0; k <= nC; k++) {
        const s = a0 + (a1 - a0) * (k / Math.max(1, nC)), p = V(loopAt(i, s)), p2 = V(loopAt(i, s + 0.002)), T = p2.clone().sub(p).normalize();
        const R = new THREE.Vector3().crossVectors(T, nv).normalize();
        const tor = new THREE.TorusGeometry(CANAL_R + 0.035, 0.062, 8, 28);
        tor.applyMatrix4(new THREE.Matrix4().makeBasis(R, nv.clone(), T).setPosition(p));
        B.add(tor, k % 3 === 0 ? "#ffd23a" : k % 3 === 1 ? "#ff7a6a" : "#fff6e0", "gloss");
      }
      // gloss streak (a cartoon highlight that follows the tube, broken into dashes)
      const gl: number[] = [], gi: number[] = [];
      const Ldir = new THREE.Vector3(-0.45, 0.55, 0.7).normalize(), steps = Math.round(len * (a1 - a0) / 0.05);
      for (let k = 0; k < steps; k++) {
        const dashOn = (Math.floor(k / 12) % 3) !== 2; if (!dashOn) continue;
        const sA = a0 + (a1 - a0) * (k / steps), sB = a0 + (a1 - a0) * ((k + 1.2) / steps);
        const edge = Math.min(k % 12, 11 - (k % 12)), w = 0.012 + 0.016 * Math.min(1, edge / 3);
        const quad: THREE.Vector3[] = [];
        for (const s of [sA, sB]) {
          const p = V(loopAt(i, s)), T = V(loopAt(i, s + 0.002)).sub(p).normalize();
          const d = Ldir.clone().addScaledVector(T, -Ldir.dot(T)).normalize(), side = new THREE.Vector3().crossVectors(T, d).normalize();
          const c = p.clone().addScaledVector(d, CANAL_R + 0.006);
          quad.push(c.clone().addScaledVector(side, -w), c.clone().addScaledVector(side, w));
        }
        const base = gl.length / 3; quad.forEach((v) => gl.push(v.x, v.y, v.z)); gi.push(base, base + 1, base + 2, base + 1, base + 3, base + 2);
      }
      const gg = new THREE.BufferGeometry(); gg.setAttribute("position", new THREE.Float32BufferAttribute(gl, 3)); gg.setIndex(gi); gg.computeVertexNormals();
      const gm = new THREE.Mesh(gg, new THREE.MeshBasicMaterial({ color: "#ffffff", transparent: true, opacity: 0.85, depthWrite: false, side: THREE.DoubleSide }));
      gm.layers.set(NOINK); gm.frustumCulled = false; gm.renderOrder = 6; this.root.add(gm);
      // the sticker plate on the loop's front point (facing +z)
      const sFront = i === 0 ? 0.73 : i === 1 ? 0.25 : 0.5;
      const pp = loopAt(i, sFront);
      const tex = plateTex(`loop${i}`, `LOOP ${"ABC"[i]}`, ["#ffd23a", "#ff9ab8", "#8fe3b0"][i], "#241726", 512, 160, 0);
      const pl = new THREE.Mesh(new THREE.PlaneGeometry(0.62, 0.2), new THREE.MeshPhongMaterial({ map: tex, specular: new THREE.Color(0.2, 0.2, 0.2), shininess: 30, emissive: new THREE.Color(0.35, 0.35, 0.35), emissiveMap: tex }));
      pl.position.set(pp[0], pp[1], pp[2] + CANAL_R + 0.06); pl.frustumCulled = false; plateFace.push(pl);
      const pb = new THREE.Mesh(new THREE.BoxGeometry(0.66, 0.24, 0.05), twoTone(new THREE.MeshPhongMaterial({ color: "#241726" })));
      pb.position.set(pp[0], pp[1], pp[2] + CANAL_R + 0.025); pb.frustumCulled = false; this.root.add(pb, pl);
    });
    // ---- the vestibule sac behind the ampulla + three short pipes (the loops "join" behind) ----
    const SAC: V3 = [EAR[0], 3.35, -3.75];
    const sacM = new THREE.Mesh(new THREE.SphereGeometry(0.62, 28, 18), glassMat("#cdf4ff", 0.22, 0.6, "sac"));
    sacM.position.set(...SAC); sacM.layers.set(NOINK); sacM.frustumCulled = false; sacM.renderOrder = 5; this.root.add(sacM);
    const sacF = new THREE.Mesh(new THREE.SphereGeometry(0.5, 24, 16), twoTone(new THREE.MeshPhongMaterial({ color: "#58c4ee", emissive: new THREE.Color("#0d5e8a"), specular: new THREE.Color(0.9, 0.95, 1), shininess: 90 })));
    sacF.position.set(...SAC); sacF.frustumCulled = false; sacF.castShadow = false; this.root.add(sacF);
    const links: [V3, V3, V3][] = [
      [loopAt(0, 0.5), [SAC[0] + 0.15, 4.0, -3.45], SAC], [loopAt(1, 0.04), [SAC[0] - 0.7, 3.2, -3.5], SAC], [loopAt(2, 0.75), [SAC[0] + 0.4, 4.3, -3.6], SAC],
    ];
    links.forEach(([a, m, b], k) => {
      const cv = new THREE.CatmullRomCurve3([V(a), V(m), V(b)], false, "centripetal"), N = 36, pts = cv.getPoints(N - 1);
      const F = framesFrom(pts, () => new THREE.Vector3(0.3, 0.2, 1).normalize());
      this.sacTubes.push(this.addTube(F, cv.getLength(), 7 + k, "#3cbcf0", "#0b5f92", 3, 0, 1, 0.2));
      for (const u of [0.3, 0.7]) { const p = cv.getPoint(u), T = cv.getTangent(u), tor = new THREE.TorusGeometry(CANAL_R + 0.03, 0.055, 8, 24);
        const Rv = new THREE.Vector3().crossVectors(T, new THREE.Vector3(0, 1, 0)).normalize(), Bv = new THREE.Vector3().crossVectors(Rv, T).normalize();
        tor.applyMatrix4(new THREE.Matrix4().makeBasis(Rv, Bv, T).setPosition(p)); B.add(tor, "#ff7a6a", "gloss"); }
    });
    // little back brackets: the loops are bolted to the cavern's back wall (white pegs + brass flanges)
    for (const [x, y] of [[-1.55, 2.2], [1.55, 2.2], [0, 4.3]]) { /* loop A pegs */
      B.add(new THREE.CylinderGeometry(0.05, 0.05, 1.1, 8).rotateX(Math.PI / 2).translate(EAR[0] + x, y, -3.35), "#e9e2d2", "paint");
      B.add(new THREE.CylinderGeometry(0.13, 0.13, 0.05, 14).rotateX(Math.PI / 2).translate(EAR[0] + x, y, -3.9), "#d9a63a", "brass");
    }
    B.build(this.root);
    // ---- bubbles riding the fluid (instanced, on the camera-facing side of each tube) ----
    const NB = [18, 10, 10];
    this.bubbles = new THREE.InstancedMesh(new THREE.SphereGeometry(1, 10, 8), twoTone(new THREE.MeshPhongMaterial({ color: "#f2fcff", specular: new THREE.Color(1, 1, 1), shininess: 120, emissive: new THREE.Color("#4a8aa0") })), NB[0] + NB[1] + NB[2]);
    this.bubbles.frustumCulled = false; this.bubbles.castShadow = false; this.root.add(this.bubbles);
    NB.forEach((n, i) => { for (let k = 0; k < n; k++) this.bub.push({ i, s: hash(i * 7 + k, 3.3), k, lat: (hash(k, i + 5.1) - 0.5) * 0.2, sz: 0.032 + 0.05 * hash(k * 3 + 1, i), sp: 0.85 + 0.3 * hash(k, i * 9) }); });
    // floaty specks in the ampulla's water
    this.specks = new THREE.InstancedMesh(new THREE.SphereGeometry(1, 6, 5), new THREE.MeshBasicMaterial({ color: "#e6fbff", transparent: true, opacity: 0.8, depthWrite: false }), 36);
    this.specks.frustumCulled = false; this.specks.layers.set(NOINK); this.specks.renderOrder = 7; this.root.add(this.specks);
    for (let k = 0; k < 36; k++) this.spk.push({ x: (hash(k, 1.7) - 0.5) * 1.7, y: 0.75 + 1.1 * hash(k, 2.9), z: -2.0 + 0.85 * hash(k, 4.1), sz: 0.005 + 0.007 * hash(k, 6.3), k });
    // a rubber duck riding loop A's slide (a free water-park gag: it rides the fluid, so it sloshes the wrong way round with it)
    { const D = new Batch(0.34);
      D.add(new THREE.SphereGeometry(1, 18, 12).scale(0.13, 0.09, 0.09).translate(0, 0.09, 0), "#ffd23a", "gloss");
      D.add(new THREE.ConeGeometry(0.05, 0.1, 10).rotateZ(Math.PI / 2 + 0.5).translate(-0.14, 0.15, 0), "#ffd23a", "gloss");
      D.add(new THREE.SphereGeometry(0.062, 14, 10).translate(0.08, 0.19, 0), "#ffd23a", "gloss");
      D.add(new THREE.SphereGeometry(1, 10, 8).scale(0.045, 0.022, 0.04).translate(0.15, 0.175, 0), "#ff8a2a", "gloss");
      for (const sz of [-1, 1]) { D.add(new THREE.SphereGeometry(0.012, 8, 6).translate(0.105, 0.21, sz * 0.045), "#241726", "gloss"); D.add(new THREE.SphereGeometry(1, 10, 8).scale(0.06, 0.035, 0.012).translate(-0.01, 0.1, sz * 0.085), "#ffb81c", "gloss"); }
      D.build(this.duck); this.duck.scale.setScalar(1.9); this.root.add(this.duck); }
    this.root.traverse((o) => { o.frustumCulled = false; });
    void upN; void cl01; void sm; void FPS;
  }

  update(id: number, t: number) {
    const E = earAt(id, t), f = t * FPS, flow = Math.abs(E.flow);
    const glintT = (f - 191) / 75, glintOn = glintT > 0 && glintT < 1 ? Math.sin(Math.PI * glintT) : 0;
    this.tubes.forEach((tb, i) => {
      const u = tb.u;
      u.uPhase.value = E.phase * (i === 0 ? 1 : 1 + 0.15 * i) + 0.004 * E.idle * Math.sin(t * 0.9 + i);
      u.uWave.value = 0.034 * flow * (0.6 + 0.4 * Math.sin(t * 5 + i)) + 0.007 * E.idle * (0.5 + 0.5 * Math.sin(t * 2.2 + i * 2));
      u.uFlow.value = flow; u.uGlint.value = (glintT + i * 0.11) % 1; u.uGlintK.value = 0.9 * glintOn;
    });
    this.sacTubes.forEach((tb) => { tb.u.uPhase.value = E.phase * 0.7; tb.u.uFlow.value = flow; tb.u.uWave.value = 0.02 * flow; tb.u.uGlintK.value = 0.7 * glintOn; tb.u.uGlint.value = glintT % 1; });
    // bubbles: ride loopAt(i, s + phase) on the camera-facing side
    const off: V3[] = [[0, 0, 1], [1, 0, 0.35], [0, -1, 0.25]];
    this.bub.forEach((b, n) => {
      const s = b.s + E.phase * b.sp + 0.004 * Math.sin(t * 1.3 + b.k);
      let sw = ((s % 1) + 1) % 1;
      if (b.i === 0) sw = 0.27 + sw * 0.46; // loop A: only the drawn arc (the bottom arc is the bulb)
      const p = loopAt(b.i, sw), o = off[b.i], ol = Math.hypot(...o), lat = b.lat;
      const wob = 1 + 0.15 * flow * Math.sin(t * 8 + b.k * 1.7);
      this.ps.set(p[0] + (o[0] / ol) * (FLUID_R - b.sz * 0.2) + lat * (b.i === 0 ? 0.3 : 0.3), p[1] + (o[1] / ol) * (FLUID_R - b.sz * 0.2) + lat * 0.6, p[2] + (o[2] / ol) * (FLUID_R - b.sz * 0.2));
      const sz = b.sz * wob * (1 + 0.3 * flow);
      this.sc.set(sz, sz, sz); this.m4.compose(this.ps, this.q, this.sc); this.bubbles.setMatrixAt(n, this.m4);
    });
    this.bubbles.instanceMatrix.needsUpdate = true;
    // specks in the ampulla: drift along x with the flow (loop A's bottom arc runs +x at positive phase), a lazy float when still
    this.spk.forEach((p, n) => {
      const x = ((((p.x + 0.85 + E.phase * 1.7 * (0.6 + 0.8 * hash(p.k, 8.1))) % 1.7) + 1.7) % 1.7) - 0.85;
      const y = p.y + 0.05 * Math.sin(t * 1.1 + p.k * 2.3) + 0.03 * Math.sin(t * 3.1 + p.k), z = p.z + 0.04 * Math.cos(t * 0.8 + p.k);
      const edge = 1 - Math.pow(Math.abs(x) / 0.85, 4);
      this.ps.set(AMP_AT[0] + x, y, z); const sz = p.sz * Math.max(0, edge) * (1 + 0.6 * flow);
      this.sc.set(sz, sz, sz); this.m4.compose(this.ps, this.q, this.sc); this.specks.setMatrixAt(n, this.m4);
    });
    this.specks.instanceMatrix.needsUpdate = true;
    // the duck: ping-pongs along loop A's drawn arc with the fluid phase, turning round (a squash through zero) when it reverses
    { const sd = 0.5 - 0.22 * Math.sin(TAU * E.phase * 0.35 + 0.6), sd2 = 0.5 - 0.22 * Math.sin(TAU * (E.phase * 0.35 + 0.01) + 0.6), p = loopAt(0, sd), p2 = loopAt(0, sd2);
      const mx = p2[0] - p[0], bob = 0.012 * Math.sin(t * 3.1) + 0.01 * flow * Math.sin(t * 11);
      this.duck.position.set(p[0], p[1] + FLUID_R * 0.35 + bob, p[2] + FLUID_R + 0.12);
      const face = Math.tanh(mx * 400); this.duck.scale.x = 1.9 * (Math.abs(face) < 0.25 ? 0.25 * Math.sign(face || 1) : face); this.duck.rotation.z = -0.15 * face * (1 + flow);
    }
  }
}
