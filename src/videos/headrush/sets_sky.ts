// OWNER: agent a (sets). THE SKY (shot 5), local to SKY = (4000,0,0): high above a golden-blue CLOUD SEA (SKYD.cloudY),
// the jet fixed at the origin flying -z; the clouds STREAM +z at SKYD.stream (60 m/s) so the jet clearly flies. Painted
// cumulus: instanced squashed icosphere puffs (swirl-painted, two-tone lit, ink-rimmed by the world's ink pass) in
// clusters over a mottled cloud floor; a band of towering cumulus on the horizon (taller the farther out, so nothing
// ever crosses the jet); thin streaky cirrus high above. Everything is a pure function of t (z wraps with a scale fade at
// the far ends: nothing pops). SHARP: the near cloud tops sit well inside the fog's near distance.
import * as THREE from "three";
import { ctex, rng } from "../bridge/paint";
import { NOINK } from "../bridge/ink";
import { SKY } from "./story";
import { SKYD, worldSun } from "./sets_layout";
import { lset, imat, setLights, setAperture, LSet } from "./sets_kit";

const WRAP = 1000, HALF = WRAP / 2;
const ss = (a: number, b: number, x: number) => { const u = Math.max(0, Math.min(1, (x - a) / (b - a))); return u * u * (3 - 2 * u); };

/** the puff skin: white with faint cool swirls + a warm lumpy highlight (uv wraps the icosphere) */
const puffTex = () => ctex("hrSkyPuff", 512, 256, (g, r) => {
  g.fillStyle = "#ffffff"; g.fillRect(0, 0, 512, 256);
  for (let i = 0; i < 26; i++) {
    const x = r() * 512, y = r() * 256, R = 20 + r() * 50;
    const gr = g.createRadialGradient(x, y, 2, x, y, R); gr.addColorStop(0, "rgba(206,218,244,0.5)"); gr.addColorStop(1, "rgba(206,218,244,0)");
    g.fillStyle = gr; g.fillRect(x - R, y - R, R * 2, R * 2);
  }
  g.strokeStyle = "rgba(150,164,206,0.16)"; g.lineWidth = 3; g.lineCap = "round";
  for (let i = 0; i < 20; i++) { const x = r() * 512, y = r() * 256, R = 14 + r() * 36, a = r() * 6; g.beginPath(); g.arc(x, y, R, a, a + 1.6 + r() * 1.2); g.stroke(); }
  for (let i = 0; i < 14; i++) { const x = r() * 512, y = r() * 256, R = 10 + r() * 24; const gr = g.createRadialGradient(x, y, 1, x, y, R); gr.addColorStop(0, "rgba(255,255,255,0.8)"); gr.addColorStop(1, "rgba(255,255,255,0)"); g.fillStyle = gr; g.fillRect(x - R, y - R, R * 2, R * 2); }
});
/** the cloud FLOOR (120 m tile): cream-white with soft blue hollows and painted swirl ridges */
const floorTex = () => ctex("hrSkyFloor", 1024, 1024, (g, r) => {
  g.fillStyle = "#f4eef2"; g.fillRect(0, 0, 1024, 1024);
  for (let i = 0; i < 70; i++) { const x = r() * 1024, y = r() * 1024, R = 40 + r() * 110; const gr = g.createRadialGradient(x, y, 4, x, y, R); gr.addColorStop(0, "rgba(176,196,236,0.42)"); gr.addColorStop(1, "rgba(176,196,236,0)"); g.fillStyle = gr; g.fillRect(x - R, y - R, R * 2, R * 2); }
  for (let i = 0; i < 40; i++) { const x = r() * 1024, y = r() * 1024, R = 30 + r() * 80; const gr = g.createRadialGradient(x, y, 4, x, y, R); gr.addColorStop(0, "rgba(255,244,214,0.8)"); gr.addColorStop(1, "rgba(255,244,214,0)"); g.fillStyle = gr; g.fillRect(x - R, y - R, R * 2, R * 2); }
  g.strokeStyle = "rgba(140,156,206,0.4)"; g.lineWidth = 5; g.lineCap = "round";
  for (let i = 0; i < 46; i++) { const x = r() * 1024, y = r() * 1024, R = 30 + r() * 90, a = r() * 6; g.beginPath(); g.arc(x, y, R, a, a + 1.2 + r()); g.stroke(); g.beginPath(); g.arc(x + 1024, y, R, a, a + 1.2); g.stroke(); }
});
/** a cirrus streak (soft, fibrous, alpha) */
const cirrusTex = () => ctex("hrSkyCirrus", 1024, 256, (g, r) => {
  g.clearRect(0, 0, 1024, 256);
  for (let i = 0; i < 130; i++) {
    const y = 128 + (r() - 0.5) * 90, x = r() * 1024, L = 160 + r() * 360;
    const gr = g.createLinearGradient(x, 0, x + L, 0); gr.addColorStop(0, "rgba(255,255,255,0)"); gr.addColorStop(0.35, `rgba(255,248,236,${0.1 + r() * 0.2})`); gr.addColorStop(1, "rgba(255,255,255,0)");
    g.strokeStyle = gr; g.lineWidth = 1.5 + r() * 3; g.beginPath(); g.moveTo(x, y); g.quadraticCurveTo(x + L / 2, y + (r() - 0.5) * 30, x + L, y + (r() - 0.5) * 20); g.stroke();
  }
  const m = g.createLinearGradient(0, 0, 0, 256); m.addColorStop(0, "rgba(0,0,0,1)"); m.addColorStop(0.5, "rgba(0,0,0,0)"); m.addColorStop(1, "rgba(0,0,0,1)");
  g.globalCompositeOperation = "destination-out"; g.fillStyle = m; g.fillRect(0, 0, 1024, 256); g.globalCompositeOperation = "source-over";
});

/** the painted CLOUD shader: a toon three-band shade (warm-white lit lobe / lavender mid / blue shade) by N.L against the
 *  frozen world sun, a warm rim toward the sun, per-instance tint (baked "AO": low puffs darker), the painted swirl skin;
 *  fog like the other sets. NOINK (clouds never get ink rectangles). */
const cloudMat = (map: THREE.Texture) => new THREE.ShaderMaterial({
  uniforms: { ...THREE.UniformsUtils.clone(THREE.UniformsLib.fog), uMap: { value: map }, uSun: { value: new THREE.Vector3(0, 1, 0) },
    uLit: { value: new THREE.Color(1.0, 0.95, 0.84) }, uMid: { value: new THREE.Color(0.8, 0.86, 1.0) }, uShade: { value: new THREE.Color(0.54, 0.62, 0.88) }, uRim: { value: new THREE.Color(0.55, 0.38, 0.2) } },
  vertexShader: /* glsl */ `#include <common>
    #include <fog_pars_vertex>
    attribute vec3 iCol; varying vec3 vN; varying vec3 vW; varying vec2 vUv; varying vec3 vC;
    void main(){
      vec4 lp = instanceMatrix * vec4(position, 1.0);
      vec4 w = modelMatrix * lp; vW = w.xyz; vUv = uv; vC = iCol;
      vec3 sc = vec3(length(instanceMatrix[0].xyz), length(instanceMatrix[1].xyz), length(instanceMatrix[2].xyz));
      vN = normalize(mat3(modelMatrix) * (mat3(instanceMatrix) * (normal / (sc * sc + 1e-6))));
      vec4 mvPosition = viewMatrix * w; gl_Position = projectionMatrix * mvPosition;
      #include <fog_vertex>
    }`,
  fragmentShader: /* glsl */ `uniform sampler2D uMap; uniform vec3 uSun; uniform vec3 uLit; uniform vec3 uMid; uniform vec3 uShade; uniform vec3 uRim;
    varying vec3 vN; varying vec3 vW; varying vec2 vUv; varying vec3 vC;
    #include <common>
    #include <fog_pars_fragment>
    void main(){
      vec3 n = normalize(vN), v = normalize(cameraPosition - vW);
      float nl = dot(n, uSun);
      float lit = smoothstep(0.0, 0.16, nl), deep = smoothstep(-0.62, -0.3, nl);
      vec3 c = mix(uShade, uMid, deep); c = mix(c, uLit, lit);
      c += uRim * pow(1.0 - max(dot(n, v), 0.0), 2.6) * smoothstep(-0.3, 0.5, nl);
      vec3 tx = texture2D(uMap, vUv).rgb;
      c *= vC * (0.82 + 0.18 * tx);
      gl_FragColor = vec4(c, 1.0);
      #ifdef USE_FOG
      gl_FragColor.rgb = mix(gl_FragColor.rgb, fogColor, smoothstep(fogNear, fogFar, vFogDepth));
      #endif
    }`,
  fog: true,
});

type Puff = { x: number; y: number; z0: number; rx: number; ry: number; rz: number; col: THREE.Color };

export class SkyShell {
  root = new THREE.Group();
  private S: LSet = lset(); private puffs: Puff[] = []; private im: THREE.InstancedMesh; private floor: THREE.Mesh; private mat!: THREE.ShaderMaterial; private cirrus: THREE.Mesh[] = [];
  private M = new THREE.Matrix4(); private Q = new THREE.Quaternion(); private Pv = new THREE.Vector3(); private Sc = new THREE.Vector3();
  constructor() {
    const R = this.root, r = rng(4242), Y = SKYD.cloudY;
    R.position.set(...SKY);
    const warm = new THREE.Color("#fffcf6"), cool = new THREE.Color("#e6eeff"), cream = new THREE.Color("#fff6e8");
    const col = () => { const k = r(); return k < 0.5 ? warm.clone().lerp(cool, r() * 0.6) : k < 0.8 ? cream.clone().lerp(warm, r()) : cool.clone().lerp(warm, r() * 0.4); };
    // a cumulus MOUND: a dome of many small puffs (big + low in the middle, small + high on top), cauliflower-lumpy
    const mound = (cx: number, cz: number, Rm: number, baseY: number, n: number, rise: number, vs: number, maxTop: number) => {
      for (let k = 0; k < n; k++) {
        const a = r() * Math.PI * 2, d = Math.sqrt(r()) * Rm, hg = Math.max(0, 1 - (d / Rm) ** 2);
        const rr = Rm * (0.26 + 0.3 * r()) * (0.55 + 0.5 * hg), y = baseY + hg * rise * (0.25 + 0.75 * r());
        this.puffs.push({ x: cx + Math.cos(a) * d, y: Math.min(y, maxTop - rr * vs), z0: cz + Math.sin(a) * d, rx: rr, ry: rr * vs, rz: rr * (0.9 + 0.2 * r()), col: col().multiplyScalar(0.74 + 0.3 * Math.min(1, (y - baseY) / Math.max(1, rise) * 1.6 + hg * 0.3)) });
      }
    };
    // the near field: low cumulus mounds (tops <= Y + 12, well below the jet)
    for (let c = 0; c < 110; c++) mound((r() - 0.5) * 300, r() * WRAP - HALF, 9 + r() * 12, Y + 0.5, 10, 13, 0.62, Y + 10);
    // the horizon band: towering cumulus, taller the farther out
    for (let c = 0; c < 16; c++) {
      const sx = r() < 0.5 ? -1 : 1, cx = sx * (150 + r() * 560), Rm = 40 + r() * 50, room = Math.max(14, (Math.abs(cx) - 80) * 0.3);
      mound(cx, r() * WRAP - HALF, Rm, Y, 22, Math.min(Rm * 1.2, room * 1.4), 0.85, Y + room + 10);
    }
    this.mat = cloudMat(puffTex());
    const geo = new THREE.IcosahedronGeometry(1, 3), iCol = new Float32Array(this.puffs.length * 3);
    this.puffs.forEach((p, i) => iCol.set([p.col.r, p.col.g, p.col.b], i * 3));
    geo.setAttribute("iCol", new THREE.InstancedBufferAttribute(iCol, 3));
    this.im = new THREE.InstancedMesh(geo, this.mat, this.puffs.length);
    this.im.instanceMatrix.setUsage(THREE.DynamicDrawUsage); this.im.frustumCulled = false; this.im.layers.set(NOINK);
    R.add(this.im);
    // the cloud floor (a 120 m tile; shifted by whole tiles so it streams without a seam)
    this.floor = new THREE.Mesh(new THREE.PlaneGeometry(1800, 1800), imat(this.S, { map: floorTex(), rep: [1800 / 120, 1800 / 120], rim: 0.1, col: "#d4e0f6" }));
    this.floor.rotation.x = -Math.PI / 2; this.floor.position.y = Y - 0.5; this.floor.frustumCulled = false; this.floor.layers.set(NOINK); R.add(this.floor);
    // thin high cirrus (NOINK, additive-ish alpha)
    const ct = cirrusTex();
    for (let i = 0; i < 9; i++) {
      const m = new THREE.Mesh(new THREE.PlaneGeometry(520, 110), new THREE.MeshBasicMaterial({ map: ct, transparent: true, depthWrite: false, opacity: 0.55, fog: true }));
      m.rotation.x = -Math.PI / 2 + 0.05; m.rotation.z = (i - 4) * 0.22; m.position.set(-420 + i * 105, 70 + (i % 3) * 38, -300 + ((i * 197) % 500) - 250);
      m.layers.set(NOINK); m.frustumCulled = false; m.userData.z0 = m.position.z; R.add(m); this.cirrus.push(m);
    }
  }
  update(id: number, t: number) {
    const s = SKYD.stream * t, M = this.M, S = this.S;
    // the sky rig: cool sky-blue ambient from above, a pink-cream bounce from the cloud floor, the low warm sun ahead-left
    S.u.uMapK.value = 0; S.u.uOpen.value = 1; S.u.uFogCap.value = 1; S.u.uDK.value = 0; S.u.uAO.value = 0; S.u.uTT.value = t;
    (S.u.uSD.value as THREE.Vector3).copy(worldSun(id)); (S.u.uSC.value as THREE.Vector3).set(0.95, 0.72, 0.4);
    setAperture(S, 0, null); setAperture(S, 1, null); setLights(S, [], [0.5, 0.6, 0.9], [0.38, 0.34, 0.5]);
    (this.mat.uniforms.uSun.value as THREE.Vector3).copy(worldSun(id));
    for (let i = 0; i < this.puffs.length; i++) {
      const p = this.puffs[i], z = ((((p.z0 + s + HALF) % WRAP) + WRAP) % WRAP) - HALF, k = ss(HALF, HALF - 110, Math.abs(z)) * ss(0, 1, 1);
      this.Pv.set(p.x, p.y, z); this.Sc.set(Math.max(1e-3, p.rx * k), Math.max(1e-3, p.ry * k), Math.max(1e-3, p.rz * k));
      M.compose(this.Pv, this.Q, this.Sc); this.im.setMatrixAt(i, M);
    }
    this.im.instanceMatrix.needsUpdate = true;
    this.floor.position.z = s % 120;               // whole-tile shifts: the sea streams +z seamlessly
    this.cirrus.forEach((m, i) => { const z = ((((m.userData.z0 + s * 0.16 + 450) % 900) + 900) % 900) - 450; m.position.z = z; (m.material as THREE.MeshBasicMaterial).opacity = 0.55 * ss(450, 330, Math.abs(z)); void i; });
  }
}
