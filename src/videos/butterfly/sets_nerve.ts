// OWNER: agent a (sets). THE SECOND BRAIN (local to NERVE, sets_layout NERVED; shots 9, 10 "nerve" (one camera timeline, seamless at 616)).
// A glowing BLUE NERVE-NETWORK CITY AT NIGHT, "like a city's lights seen at night" but made of nerve cells, lit by the world "nerve" rig
// (a cool moon) + its own glow:
//   NEURON TOWERS: tapered stems up to round soft cell bodies (somas: dark blue-violet, inked, crisp) with glowing round WINDOWS + a big
//     glowing NUCLEUS on the front, short DENDRITE branches with glowing tips, ROOT dendrites down into the street; neighbouring towers
//     joined by sagging FIBRE "power lines"; glowing FIBRE streets on the ground between them. Fibres carry firing pulses outward
//     (nerveAt.fire, 36-frame phase: no wrap jump); nerveAt.twinkle (561-575) brightens the WHOLE city at once. Emissive <= 1.2, never
//     white. Layers of towers out to z -14, then a sea of far city lights to z -45 (it reads HUGE), stars in a calm navy sky.
//   THE HUB plaza (HUB_L): glowing hex tiles + a ring; a little CONSTRUCTION ZONE (a half-built soma in scaffolding, striped barriers:
//     the nerve cells "built" this second brain; props add the SECOND BRAIN sign, cones, cable reels).
// Kept clear: NERVED's camera space, the cable's column + VAGUS_BASE's footprint (0.8 m), the line C10cable -> the counter / the brain
// (towers behind the counter stay low), the sky behind the brain (calm), the watermark corner (plain sky / dark towers).
// Exports NV_TOWERS / NV_TIPS (local) for lightfx's glows.
import * as THREE from "three";
import { NERVE, nerveAt, COUNTER_L, VAGUS_BASE } from "./story";
import { NERVED } from "./sets_layout";
import { Bat, TRS, V3, lump } from "./sets_kit";
import { hm, rep2 } from "./sets_mat";
import { ctex, rng } from "../bridge/paint";
import { NOINK } from "../bridge/ink";

const D = NERVED, TAU = Math.PI * 2;
export type NvTower = { x: number; z: number; h: number; r: number; soma: THREE.Vector3 };
/** the towers (local), deterministic: lightfx reads them for the soma halos */
export const NV_TOWERS: NvTower[] = (() => {
  const q = rng(7301), out: NvTower[] = [], [hx, , hz] = D.hub, [cx, , cz] = COUNTER_L;
  const ok = (x: number, z: number, r: number) => {
    if (Math.abs(x) < 1.75 + r && z > -4.4) return false;                                     // the camera space + the hub + the cable column
    if (Math.hypot(x - hx, z - hz) < 2.1 + r) return false;
    if (Math.hypot(x - VAGUS_BASE[0], z - VAGUS_BASE[2]) < 1.2 + r) return false;
    for (const t of out) if (Math.hypot(t.x - x, t.z - z) < t.r + r + 0.75) return false;
    return true;
  };
  const rows = [-2.2, -3.4, -4.8, -6.2, -7.8, -9.4, -11.2, -13.2];
  for (const z0 of rows) for (let x0 = -6.4; x0 <= 6.4; x0 += 1.45) {
    const x = x0 + (q() - 0.5) * 0.8, z = z0 + (q() - 0.5) * 0.7, r = 0.32 + 0.3 * q();
    if (!ok(x, z, r) || q() < 0.18) continue;
    // lower behind the counter (C10cable reads it against the dark) + behind the brain's column
    const behindCounter = x > cx - 1.1 && x < cx + 2.4 && z < cz && z > -10;
    const nearCable = Math.abs(x - 0.3) < 1.4;
    let h = 1.5 + 2.6 * q() * (0.6 + 0.4 * Math.min(1, -z / 8));
    if (behindCounter) h = Math.min(h, 1.45); else if (nearCable) h = Math.min(h, 3.4);
    out.push({ x, z, h, r, soma: V3(x, h, z) });
  }
  return out;
})();
/** the dendrite tips (local; little glowing beads) */
export const NV_TIPS: THREE.Vector3[] = [];

// ---------------------------------------------------------------- textures (bfNv prefix)
/** the dark street tiles (2 x 2 m) + their glowing seams (the emissive map) */
const tileTex = (glow: boolean) => ctex("bfNvTile" + (glow ? "G" : ""), 512, 512, (g, r) => {
  g.fillStyle = glow ? "#000000" : "#141c3a"; g.fillRect(0, 0, 512, 512);
  if (!glow) for (let j = 0; j < 4; j++) for (let i = 0; i < 4; i++) { const v = 0.85 + 0.3 * r(); g.fillStyle = `rgb(${Math.round(26 * v)},${Math.round(36 * v)},${Math.round(70 * v)})`; g.fillRect(i * 128 + 4, j * 128 + 4, 120, 120); }
  g.strokeStyle = glow ? "#1a6a9a" : "#0a1028"; g.lineWidth = 4;
  for (let k = 0; k <= 4; k++) { g.beginPath(); g.moveTo(k * 128, 0); g.lineTo(k * 128, 512); g.stroke(); g.beginPath(); g.moveTo(0, k * 128); g.lineTo(512, k * 128); g.stroke(); }
  if (glow) for (let i = 0; i < 10; i++) { const x = Math.floor(r() * 4) * 128, y = Math.floor(r() * 4) * 128; g.fillStyle = "#3ac8ff"; g.beginPath(); g.arc(x, y, 6, 0, TAU); g.fill(); }
});
/** the hub's glowing HEX tiles (emissive map; 1 x 1 m) */
const hexTex = () => ctex("bfNvHex", 512, 512, (g) => {
  g.fillStyle = "#000"; g.fillRect(0, 0, 512, 512);
  const s = 64, h = s * Math.sqrt(3) / 2;
  g.strokeStyle = "#2ab0e8"; g.lineWidth = 5;
  for (let row = -1; row < 512 / h + 1; row++) for (let col = -1; col < 512 / (s * 1.5) + 1; col++) {
    const cx = col * s * 1.5, cy = row * h * 2 + (col % 2 ? h : 0);
    g.beginPath(); for (let k = 0; k <= 6; k++) { const a = (k / 6) * TAU; const x = cx + Math.cos(a) * (s - 6), y = cy + Math.sin(a) * (s - 6); if (k) g.lineTo(x, y); else g.moveTo(x, y); } g.stroke();
    g.fillStyle = "rgba(40,120,200,0.25)"; g.fill();
  }
});
/** the striped construction barrier (yellow / navy chevrons, no words) */
const stripeTex = () => ctex("bfNvStripe", 256, 64, (g) => {
  g.fillStyle = "#1a2240"; g.fillRect(0, 0, 256, 64);
  g.fillStyle = "#ffcc2a"; for (let x = -64; x < 320; x += 48) { g.beginPath(); g.moveTo(x, 0); g.lineTo(x + 24, 0); g.lineTo(x + 56, 64); g.lineTo(x + 32, 64); g.closePath(); g.fill(); }
});

// ---------------------------------------------------------------- the fibre shader (glowing tubes, pulses running along aL)
const fibreMat = () => new THREE.ShaderMaterial({
  uniforms: { uFire: { value: 0 }, uTw: { value: 0 }, uC: { value: new THREE.Color(0.16, 0.62, 0.95) }, uP: { value: new THREE.Color(0.75, 1.0, 1.1) }, uFog: { value: new THREE.Color(0.05, 0.08, 0.18) } },
  vertexShader: `attribute float aL; attribute float aK; varying float vL; varying float vK; varying float vDist;
    void main(){ vL = aL; vK = aK; vec4 w = modelMatrix * vec4(position, 1.0); vDist = length(cameraPosition - w.xyz); gl_Position = projectionMatrix * viewMatrix * w; }`,
  fragmentShader: /* glsl */ `uniform float uFire; uniform float uTw; uniform vec3 uC; uniform vec3 uP; uniform vec3 uFog; varying float vL; varying float vK; varying float vDist;
    void main(){
      float ph = fract(vL * 0.42 - uFire + vK);
      float pulse = smoothstep(0.82, 0.95, ph) * (1.0 - smoothstep(0.95, 1.0, ph));
      vec3 c = uC * (0.75 + 0.55 * uTw) + uP * pulse * (0.8 + 0.3 * uTw);
      float fogK = smoothstep(16.0, 46.0, vDist) * 0.6;
      gl_FragColor = vec4(min(mix(c, uFog, fogK), vec3(1.2)), 1.0);
    }`,
});

export class NerveShell {
  root = new THREE.Group();
  private fib: THREE.ShaderMaterial;
  private winM: THREE.MeshLambertMaterial; private nucM: THREE.MeshLambertMaterial; private tipM: THREE.MeshLambertMaterial;
  private groundM: THREE.MeshLambertMaterial; private hexM: THREE.MeshLambertMaterial;
  private lights: THREE.PointsMaterial;
  constructor() {
    const R = this.root;
    R.position.set(...NERVE);
    const q = rng(7311), b = new Bat(), nc = new Bat(), em = new Bat();
    const vc = hm("bfNvPlainV", { vertexColors: true });
    const somaM = hm("bfNvSoma", { vertexColors: true, emissive: "#1a2a6a", emissiveIntensity: 0.35 });
    const stemM = hm("bfNvStem", { vertexColors: true, emissive: "#14205a", emissiveIntensity: 0.3 });
    this.winM = hm("bfNvWin", { color: "#9aeaff", emissive: "#6ad8ff", emissiveIntensity: 0.9 });
    this.nucM = hm("bfNvNuc", { color: "#c8a8ff", emissive: "#8a7aff", emissiveIntensity: 0.75 });
    this.tipM = hm("bfNvTip", { color: "#fff2a8", emissive: "#ffe27a", emissiveIntensity: 0.8 });
    this.fib = fibreMat();
    // ================================================== THE GROUND: dark tiles with glowing seams; the hub's hex plaza + its ring
    {
      const g = new THREE.CircleGeometry(120, 64).rotateX(-Math.PI / 2), p = g.getAttribute("position") as THREE.BufferAttribute, uv = g.getAttribute("uv") as THREE.BufferAttribute;
      for (let i = 0; i < p.count; i++) uv.setXY(i, p.getX(i), -p.getZ(i));
      this.groundM = hm("bfNvGround", { map: rep2(tileTex(false), 0.5, 0.5), emissive: "#ffffff", emissiveMap: rep2(tileTex(true), 0.5, 0.5), emissiveIntensity: 0.55 });
      const gm = new THREE.Mesh(g, this.groundM); gm.receiveShadow = true; R.add(gm);
      const [hx, , hz] = D.hub, hg = new THREE.CircleGeometry(1.7, 64).rotateX(-Math.PI / 2).translate(hx, 0.004, hz), hp = hg.getAttribute("position") as THREE.BufferAttribute, hu = hg.getAttribute("uv") as THREE.BufferAttribute;
      for (let i = 0; i < hp.count; i++) hu.setXY(i, hp.getX(i), -hp.getZ(i));
      this.hexM = hm("bfNvHexM", { color: "#1a2a58", emissive: "#ffffff", emissiveMap: rep2(hexTex(), 1, 1), emissiveIntensity: 0.6 });
      const hm2 = new THREE.Mesh(hg, this.hexM); hm2.receiveShadow = true; R.add(hm2);
      b.add(new THREE.TorusGeometry(1.72, 0.04, 8, 96).rotateX(Math.PI / 2), this.winM, TRS(hx, 0.02, hz));
    }
    // ================================================== THE NEURON TOWERS (stem, soma, windows, nucleus, dendrites + roots)
    const fibres: { pts: THREE.Vector3[]; r: number; k: number }[] = [];
    const somaCols = ["#2a3a8a", "#3a2a7a", "#24408a", "#30306e"];
    NV_TOWERS.forEach((T, i) => {
      const { x, z, h, r } = T, col = somaCols[i % 4];
      // the stem (a soft taper flaring at the street)
      b.lathe(stemM, [[0.001, 0], [r * 0.75, 0], [r * 0.42, 0.12], [r * 0.3, h * 0.35], [r * 0.32, h - r * 0.6], [0.001, h - r * 0.4]], TRS(x, 0, z), 16, "#1e2a60");
      // the soma (a soft blob) + windows (rows round its front half) + the nucleus bump
      b.add(lump(r, r * 0.92, r, 7400 + i, 0.08, 20, false), somaM, TRS(x, h, z, q() * TAU), col);
      const nw = 4 + Math.floor(q() * 5);
      for (let k = 0; k < nw; k++) {
        const az = (q() - 0.5) * 2.6, el = (q() - 0.35) * 0.9, n = V3(Math.sin(az) * Math.cos(el), Math.sin(el), Math.cos(az) * Math.cos(el));
        const p = V3(x, h, z).addScaledVector(n, r * 0.99), M = new THREE.Matrix4().lookAt(V3(0, 0, 0), n.clone().negate(), V3(0, 1, 0)).setPosition(p);
        nc.add(new THREE.CircleGeometry(r * (0.09 + 0.05 * q()), 16), this.winM, M);
      }
      const nn = V3(0.25 * (q() - 0.5), 0.2, 1).normalize();
      nc.sph(this.nucM, TRS(x + nn.x * r * 0.78, h + nn.y * r * 0.78, z + nn.z * r * 0.78, 0, 0, 0, r * 0.32), 16);
      // dendrites: 3-4 short branches up + out from the soma, each forking once, beads at the tips
      const nd = 3 + Math.floor(q() * 2);
      for (let k = 0; k < nd; k++) {
        const a = (k / nd) * TAU + q() * 0.8, up = 0.5 + 0.4 * q(), dir = V3(Math.cos(a) * (1 - up * 0.5), up, Math.sin(a) * (1 - up * 0.5)).normalize();
        const p0 = V3(x, h, z).addScaledVector(dir, r * 0.85), p1 = p0.clone().addScaledVector(dir, 0.3 + 0.25 * q()).add(V3(0, 0.05, 0));
        fibres.push({ pts: [p0, p0.clone().lerp(p1, 0.5).add(V3(0, 0.04, 0)), p1], r: 0.022, k: q() });
        for (const s of [-1, 1]) {
          const d2 = dir.clone().applyAxisAngle(V3(0, 1, 0), s * 0.6).add(V3(0, 0.25, 0)).normalize(), p2 = p1.clone().addScaledVector(d2, 0.18 + 0.12 * q());
          fibres.push({ pts: [p1, p1.clone().lerp(p2, 0.5), p2], r: 0.014, k: q() });
          NV_TIPS.push(p2.clone()); em.sph(this.tipM, TRS(p2.x, p2.y, p2.z, 0, 0, 0, 0.03), 8);
        }
      }
      // roots: 3 dendrites from the stem foot curving out along the street
      for (let k = 0; k < 3; k++) {
        const a = (k / 3) * TAU + q(), L = 0.6 + 0.6 * q();
        fibres.push({ pts: [V3(x + Math.cos(a) * r * 0.45, 0.08, z + Math.sin(a) * r * 0.45), V3(x + Math.cos(a) * (r + L * 0.5), 0.03, z + Math.sin(a) * (r + L * 0.5)), V3(x + Math.cos(a + 0.3) * (r + L), 0.02, z + Math.sin(a + 0.3) * (r + L))], r: 0.018, k: q() });
      }
    });
    // ================================================== FIBRE POWER LINES: each soma to its nearest neighbours (sagging catenaries)
    {
      const done = new Set<string>();
      NV_TOWERS.forEach((A, i) => {
        const near = NV_TOWERS.map((B, j) => ({ j, d: Math.hypot(A.x - B.x, A.z - B.z) })).filter((o) => o.j !== i).sort((a, b) => a.d - b.d).slice(0, 2);
        for (const { j, d } of near) {
          const key = Math.min(i, j) + "-" + Math.max(i, j); if (done.has(key) || d > 3.2) continue; done.add(key);
          const B = NV_TOWERS[j], a = A.soma.clone(), c = B.soma.clone(), pts: THREE.Vector3[] = [];
          a.add(c.clone().sub(a).setY(0).normalize().multiplyScalar(A.r * 0.9)); c.add(a.clone().sub(c).setY(0).normalize().multiplyScalar(B.r * 0.9));
          for (let k = 0; k <= 10; k++) { const u = k / 10, p = a.clone().lerp(c, u); p.y -= Math.sin(u * Math.PI) * (0.25 + 0.08 * d); pts.push(p); }
          // keep every line out of the camera space + the cable's column
          if (pts.some((p) => Math.abs(p.x) < 1.7 && p.z > -4.4)) continue;
          fibres.push({ pts, r: 0.016, k: q() });
        }
      });
    }
    // ================================================== GLOWING FIBRE STREETS on the ground (between tower feet, + the hub's spokes)
    {
      const [hx, , hz] = D.hub;
      for (let k = 0; k < 7; k++) {
        const a = Math.PI * 1.05 + (k / 6) * Math.PI * 0.9, pts: THREE.Vector3[] = [];
        for (let s = 0; s <= 12; s++) { const rr = 1.8 + s * 0.8, aa = a + 0.12 * Math.sin(s * 0.9 + k); pts.push(V3(hx + Math.cos(aa) * rr, 0.012, hz + Math.sin(aa) * rr)); }
        fibres.push({ pts, r: 0.02, k: k / 7 });
      }
      for (let k = 0; k < 3; k++) {                                                                 // short spokes toward the camera side
        const a = Math.PI * 0.15 + k * 0.35, pts = [V3(hx + Math.cos(a) * 1.8, 0.012, hz + Math.sin(a) * 1.8), V3(hx + Math.cos(a) * 3.2, 0.012, hz + Math.sin(a) * 3.2)];
        if (Math.abs(pts[1].x) > 1.0) fibres.push({ pts, r: 0.018, k: 0.3 * k });
      }
    }
    // the fibres as one geometry (aL = metres along, aK = its pulse phase offset)
    {
      const geos: THREE.BufferGeometry[] = [];
      for (const F of fibres) {
        const curve = new THREE.CatmullRomCurve3(F.pts), L = curve.getLength(), seg = Math.max(6, Math.round(L * 10));
        const g = new THREE.TubeGeometry(curve, seg, F.r, 5, false).toNonIndexed(), uv = g.getAttribute("uv") as THREE.BufferAttribute, n = uv.count;
        const aL = new Float32Array(n), aK = new Float32Array(n).fill(F.k);
        for (let i = 0; i < n; i++) aL[i] = uv.getX(i) * L;
        const o = new THREE.BufferGeometry(); o.setAttribute("position", g.getAttribute("position")); o.setAttribute("aL", new THREE.BufferAttribute(aL, 1)); o.setAttribute("aK", new THREE.BufferAttribute(aK, 1));
        geos.push(o);
      }
      const merged = new THREE.BufferGeometry(), tot = geos.reduce((s, g) => s + g.getAttribute("position").count, 0);
      const P = new Float32Array(tot * 3), AL = new Float32Array(tot), AK = new Float32Array(tot); let off = 0;
      for (const g of geos) { const c = g.getAttribute("position").count; P.set(g.getAttribute("position").array as Float32Array, off * 3); AL.set(g.getAttribute("aL").array as Float32Array, off); AK.set(g.getAttribute("aK").array as Float32Array, off); off += c; }
      merged.setAttribute("position", new THREE.BufferAttribute(P, 3)); merged.setAttribute("aL", new THREE.BufferAttribute(AL, 1)); merged.setAttribute("aK", new THREE.BufferAttribute(AK, 1));
      const m = new THREE.Mesh(merged, this.fib); m.layers.set(NOINK); m.frustumCulled = false; R.add(m);
    }
    // ================================================== THE CONSTRUCTION ZONE: a half-built soma in scaffolding + striped barriers
    {
      const x = -2.9, z = -3.6, h = 1.7, r = 0.5;
      b.lathe(stemM, [[0.001, 0], [r * 0.75, 0], [r * 0.42, 0.12], [r * 0.3, h * 0.35], [r * 0.32, h - r * 0.6], [0.001, h - r * 0.4]], TRS(x, 0, z), 16, "#1e2a60");
      b.add(new THREE.SphereGeometry(r, 20, 10, 0, TAU, Math.PI / 2, Math.PI / 2), somaM, TRS(x, h, z), "#3a2a7a");         // the lower half only
      const pole = (a: THREE.Vector3, c: THREE.Vector3) => nc.rod(vc, a, c, 0.02, 6, "#e8b840");
      for (const [dx, dz] of [[-1, -1], [1, -1], [-1, 1], [1, 1]]) pole(V3(x + dx * 0.62, 0, z + dz * 0.62), V3(x + dx * 0.62, 2.5, z + dz * 0.62));
      for (const y of [0.8, 1.6, 2.4]) for (const [a0, a1] of [[[-1, -1], [1, -1]], [[1, -1], [1, 1]], [[1, 1], [-1, 1]], [[-1, 1], [-1, -1]]] as [number, number][][]) pole(V3(x + a0[0] * 0.62, y, z + a0[1] * 0.62), V3(x + a1[0] * 0.62, y, z + a1[1] * 0.62));
      nc.box(vc, x - 0.66, 1.58, z - 0.66, x + 0.66, 1.62, z + 0.66, "#8a6a4a");
      const stM = hm("bfNvStripeM", { map: rep2(stripeTex(), 1, 1), emissive: "#ffffff", emissiveMap: rep2(stripeTex(), 1, 1), emissiveIntensity: 0.25 });
      for (const [bx, bz, yaw] of [[-2.35, -1.0, Math.PI / 2], [2.45, -1.2, Math.PI / 2], [-3.6, -2.2, 0.3]] as [number, number, number][]) {
        for (const s of [-1, 1]) nc.cyl(vc, 0.025, 0.03, 0.75, 8, TRS(bx + Math.sin(yaw) * s * 0.5, 0.375, bz + Math.cos(yaw) * s * 0.5), "#e8e8f0");
        nc.add(new THREE.BoxGeometry(1.1, 0.16, 0.03), stM, TRS(bx, 0.62, bz, yaw));
      }
    }
    b.build(R, true); nc.build(R, false); em.build(R, false, NOINK);
    // ================================================== THE FAR CITY LIGHTS (to z -45) + STARS
    {
      const n = 2600, P = new Float32Array(n * 3), Cc = new Float32Array(n * 3), pal = [[0.3, 0.85, 1.0], [0.5, 0.6, 1.0], [0.7, 0.5, 1.0], [1.0, 0.9, 0.6]];
      for (let i = 0; i < n; i++) {
        const z = -15 - 32 * Math.pow(q(), 0.8), x = (q() - 0.5) * (30 + (-z) * 1.4), y = 0.1 + Math.pow(q(), 2.2) * (2.5 + (-z) * 0.06);
        P.set([x, y, z], i * 3); const c = pal[q() < 0.75 ? Math.floor(q() * 2) : 2 + Math.floor(q() * 2)], k = 0.5 + 0.5 * q(); Cc.set([c[0] * k, c[1] * k, c[2] * k], i * 3);
      }
      const g = new THREE.BufferGeometry(); g.setAttribute("position", new THREE.BufferAttribute(P, 3)); g.setAttribute("color", new THREE.BufferAttribute(Cc, 3));
      this.lights = new THREE.PointsMaterial({ size: 2.6, sizeAttenuation: false, vertexColors: true, transparent: true, depthWrite: false, fog: false, blending: THREE.AdditiveBlending });
      const pts = new THREE.Points(g, this.lights); pts.layers.set(NOINK); pts.frustumCulled = false; R.add(pts);
      const ns = 900, S = new Float32Array(ns * 3);
      for (let i = 0; i < ns; i++) { const az = -Math.PI / 2 + (q() - 0.5) * Math.PI * 1.4, el = Math.asin(0.12 + 0.88 * Math.pow(q(), 0.7)), r = 400; S.set([Math.cos(az) * Math.cos(el) * r, Math.sin(el) * r, Math.sin(az) * Math.cos(el) * r], i * 3); }
      const sg = new THREE.BufferGeometry(); sg.setAttribute("position", new THREE.BufferAttribute(S, 3));
      const stars = new THREE.Points(sg, new THREE.PointsMaterial({ color: new THREE.Color(0.75, 0.85, 1.1), size: 2.0, sizeAttenuation: false, transparent: true, opacity: 0.75, depthWrite: false, fog: false }));
      stars.layers.set(NOINK); stars.renderOrder = -1; stars.frustumCulled = false; R.add(stars);
    }
    this.root.traverse((o) => { o.frustumCulled = false; });
  }
  update(id: number, t: number, _f: number) {
    const N = nerveAt(id, t), tw = N.twinkle;
    this.fib.uniforms.uFire.value = N.fire; this.fib.uniforms.uTw.value = tw;
    this.winM.emissiveIntensity = 0.9 + 0.3 * tw; this.nucM.emissiveIntensity = 0.75 + 0.4 * tw; this.tipM.emissiveIntensity = 0.8 + 0.4 * tw;
    this.groundM.emissiveIntensity = 0.55 + 0.35 * tw; this.hexM.emissiveIntensity = 0.6 + 0.3 * tw;
    this.lights.size = 2.6 + 1.2 * tw;
  }
}
