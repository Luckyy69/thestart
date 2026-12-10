// OWNER: agent a (sets). THE MUSCLE HALL inside the forearm (local to ARM; shot 2 "arm"). A CLOSED, cosy cartoon hall lit by its OWN rig
// (sets_kit imat on an LSet): the low warm sun "shines through the skin" (uOpen: it reaches every surface, cut by the world shadow map =
// long rope + worker shadows slanting RIGHT across the floor), soft window bands along the hall, blue-violet shade in the corners + the
// vault, warm lanterns, the warm pink fog down the hall (uFogCap) = the far end lost in haze.
//   SHELL: a fibre-mat floor (rose-tan, grain along the hall), low sheath walls (x +-hw up to SPR) springing into a big pink SHEATH VAULT
//     (a barrel arc up to ceil) with pale sheath RIBS every BAY m; the camera-side end wall at FRONT; THE TENDON WALL at farZ (silver
//     braided cords converging into a round ivory BONE GATE) with the 21 rope ANCHOR RINGS.
//   THE SKIN WINDOWS (the visible source): round glowing oculi on the LEFT haunch of the vault + tall arched windows low on the LEFT wall,
//     every BAY m down the hall (cream sun core -> orange -> rose rim, soft skin cells), pale rings; none in any shot-2 watermark corner.
//   THE LANTERNS: little brass cage work-lanterns on cords down the vault's centre line (visible bulbs; their glows are lightfx ArmFx).
//   "THOUSANDS": every rope's team beyond k >= FAR_K0 (cast draws k < FAR_K0) as instanced painted silhouettes (orange coveralls + yellow hats,
//     MR_PAL), leaning back + yanking out of step on twitchK, k up to FAR_K1 (past TEAM_N, into the haze); an invisible sun-facing twin of
//     each casts its long shadow to the right.
//   Lanes between the ropes stay clear (the teams stand there). CAMERA SPACE z > ropeZ0 + 0.5 is empty. Watermark corner = calm vault.
import * as THREE from "three";
import { ARM, twitchK, teamSoles, WORKER_SC } from "./story";
import { ARMD, worldSun, inWatermarkOf } from "./sets_layout";
import { Bat, TRS, V3, C3, lset, imat, setAperture, setLights, LDef, sweepZ, shapeWall } from "./sets_kit";
import { NOINK } from "../bridge/ink";
import * as MT from "./sets_mrtex";

const TAU = Math.PI * 2;
/** the wall height where the vault springs, the end wall behind the cameras, the window / rib bay */
const SPR = 1.5, FRONT = 6.0, BAY = 2.6;
/** the far teams drawn here: k FAR_K0..FAR_K1 of every rope */
export const FAR_K0 = 4, FAR_K1 = 19;
/** the skin windows (local; exported for ArmFx): centre, normal into the hall, radius, a low wall window or a haunch oculus */
export type SkinWin = { c: THREE.Vector3; n: THREE.Vector3; r: number; tall: boolean };
export const ARM_WINS: SkinWin[] = [];
/** the lanterns (local): bulb centres */
export const ARM_LANTERNS: THREE.Vector3[] = [];

const { hw: HW, ceil: CEIL, farZ: FAR } = ARMD;
// the vault arc: centre (0, VYC), radius VR through (+-HW, SPR) and (0, CEIL)
const RISE = CEIL - SPR, VR = (HW * HW + RISE * RISE) / (2 * RISE), VYC = CEIL - VR;
/** the cross-section profile (left floor corner -> left wall -> the vault -> right wall -> right floor corner) */
const PROFILE: [number, number][] = (() => {
  const p: [number, number][] = [[-HW, 0], [-HW, SPR * 0.5], [-HW, SPR]];
  const a0 = Math.atan2(SPR - VYC, -HW), a1 = Math.atan2(SPR - VYC, HW), n = 48;
  for (let i = 1; i < n; i++) { const a = a0 + (a1 - a0) * (i / n); p.push([Math.cos(a) * VR, VYC + Math.sin(a) * VR]); }
  p.push([HW, SPR], [HW, SPR * 0.5], [HW, 0]);
  return p;
})();

type Rig = { au: C3; ad: C3; sun: C3; lan: C3; band: number };
const RIG: Rig = { au: [0.36, 0.34, 0.66], ad: [0.4, 0.24, 0.24], sun: [1.85, 1.2, 0.8], lan: [0.9, 0.62, 0.3], band: 0.38 };

export class ArmShell {
  root = new THREE.Group();
  private S = lset();
  private far: THREE.InstancedMesh; private farSh: THREE.InstancedMesh; private farIdx: [number, number][] = [];
  private bulbM: THREE.ShaderMaterial; private lastF = -1;
  constructor() {
    const g = new THREE.Group(); g.position.set(...ARM); this.root.add(g);
    ARM_WINS.length = 0; ARM_LANTERNS.length = 0;
    const S = this.S, b = new Bat(), c = new Bat();
    const sheath = imat(S, { map: MT.sheathTex(), rep: [1 / 2, 1 / 1.6], rim: 0.05, spec: 24, specK: 0.18 });
    const floor = imat(S, { map: MT.fibreFloorTex(), rep: [1 / 1.2, 1 / 1.2] });
    const plain = imat(S, { rim: 0.04 }), pearl = imat(S, { spec: 30, specK: 0.35, rim: 0.12 }), brass = imat(S, { spec: 40, specK: 0.6, rim: 0.1 });
    const tendon = imat(S, { map: MT.tendonTex(), rim: 0.02 });
    this.bulbM = imat(S, { em: [3.2, 2.5, 1.5], col: "#000000" });
    // ================================================== THE SHELL
    {
      const fl = new THREE.PlaneGeometry(2 * HW, FRONT - FAR, 1, 1).rotateX(-Math.PI / 2).translate(0, 0, (FRONT + FAR) / 2);
      const uv = fl.getAttribute("uv") as THREE.BufferAttribute, p = fl.getAttribute("position") as THREE.BufferAttribute;
      for (let i = 0; i < uv.count; i++) uv.setXY(i, p.getX(i), -p.getZ(i));
      b.add(fl, floor);
      b.add(sweepZ(PROFILE, FAR, FRONT, 24), sheath);
      // the end walls: the tendon wall (far) + the camera-side wall (front), shaped to the profile
      const outline = PROFILE.map(([x, y]) => new THREE.Vector2(x, y));
      const tw = shapeWall(outline, [], (u, v) => V3(u, v, FAR));
      const tuv = tw.getAttribute("uv") as THREE.BufferAttribute;
      for (let i = 0; i < tuv.count; i++) tuv.setXY(i, (tuv.getX(i) + HW) / (2 * HW), tuv.getY(i) / CEIL);
      b.add(tw, tendon);
      b.add(shapeWall(outline, [], (u, v) => V3(u, v, FRONT)), sheath);
      // the floor cove: a soft rose roll where the walls meet the floor
      for (const s of [-1, 1]) c.rod(pearl, V3(s * (HW - 0.06), 0.06, FAR), V3(s * (HW - 0.06), 0.06, FRONT), 0.09, 10, "#e88a92");
      // the RIBS: pale sheath bands following the vault every BAY (from the spring line up and over)
      const arc = PROFILE.slice(2, -2);
      for (let z = -1.3 - BAY / 2; z > FAR + 0.6; z -= BAY) {
        const pts = arc.map(([x, y]) => V3(x * 0.99, VYC + (y - VYC) * 0.99, z));
        c.tube(pearl, pts, 0.05, 80, "#ffc8cc", 8);
        for (const s of [-1, 1]) c.rod(pearl, V3(s * (HW - 0.04), 0, z), V3(s * (HW - 0.04), SPR, z), 0.05, 8, "#ffc8cc");
      }
      // the tendon wall: a skirting fold + the 21 ROPE ANCHOR RINGS (ivory rings with a brass collar)
      c.rod(pearl, V3(-HW, 0.12, FAR + 0.08), V3(HW, 0.12, FAR + 0.08), 0.14, 12, "#f0d8cc");
      for (let col = -ARMD.ropeHalf; col <= ARMD.ropeHalf; col++) {
        const x = col * ARMD.ropeDX, y = ARMD.ropeY;
        c.torus(pearl, 0.085, 0.028, TRS(x, y, FAR + 0.24), "#fff4e4", TAU, 10);
        c.cyl(brass, 0.05, 0.05, 0.22, 14, TRS(x, y, FAR + 0.13, 0, Math.PI / 2), "#d8a83a");
      }
    }
    // ================================================== THE SKIN WINDOWS (left haunch oculi + low arched wall windows)
    {
      const ids = [2];
      const ocu = (z: number, i: number) => {
        const y = 2.3, x = -Math.sqrt(Math.max(0, VR * VR - (y - VYC) * (y - VYC)));
        const n = V3(-x, VYC - y, 0).normalize();          // inward normal (toward the arc centre)
        const r = 0.42, cW = V3(x, y, z).addScaledVector(n, 0.03);
        if (inWatermarkOf(ids, V3(ARM[0] + cW.x, cW.y, cW.z), r + 0.15)) return;
        ARM_WINS.push({ c: cW, n, r, tall: false });
        const q = new THREE.Quaternion().setFromUnitVectors(V3(0, 0, 1), n);
        const disc = new THREE.Mesh(new THREE.CircleGeometry(r, 40), new THREE.MeshBasicMaterial({ map: MT.skinWinTex(i % 3), color: new THREE.Color(1.25, 1.12, 1.0), fog: false }));
        disc.position.copy(cW); disc.quaternion.copy(q); disc.layers.set(NOINK); g.add(disc);
        c.torus(pearl, r + 0.035, 0.05, new THREE.Matrix4().compose(cW.clone().addScaledVector(n, 0.005), q, V3(1, 1, 1)), "#ffd0c8", TAU, 10);
      };
      const tall = (z: number, i: number) => {
        const x = -HW + 0.02, y0 = 0.42, y1 = 1.32, w = 0.62;
        if (inWatermarkOf(ids, V3(ARM[0] + x, (y0 + y1) / 2, z), 0.9)) return;
        ARM_WINS.push({ c: V3(x, (y0 + y1) / 2, z), n: V3(1, 0, 0), r: 0.45, tall: true });
        // an arched outline (shape x = along the wall, y = height)
        const pts: THREE.Vector2[] = [new THREE.Vector2(-w / 2, y0), new THREE.Vector2(w / 2, y0), new THREE.Vector2(w / 2, y1 - w / 2)];
        for (let k = 1; k < 16; k++) { const a = (k / 16) * Math.PI; pts.push(new THREE.Vector2((w / 2) * Math.cos(a), y1 - w / 2 + (w / 2) * Math.sin(a))); }
        pts.push(new THREE.Vector2(-w / 2, y1 - w / 2));
        const sg = new THREE.ShapeGeometry(new THREE.Shape(pts), 12), uv = sg.getAttribute("uv") as THREE.BufferAttribute, p = sg.getAttribute("position") as THREE.BufferAttribute;
        for (let k = 0; k < uv.count; k++) uv.setXY(k, p.getX(k) / w + 0.5, (p.getY(k) - y0) / (y1 - y0));
        const mesh = new THREE.Mesh(sg, new THREE.MeshBasicMaterial({ map: MT.skinWinTex(2 + (i % 2)), color: new THREE.Color(1.2, 1.08, 0.98), fog: false }));
        mesh.rotation.y = Math.PI / 2; mesh.position.set(x + 0.005, 0, z); mesh.layers.set(NOINK); g.add(mesh);
        // the frame: a pale rose tube round the arch + a sill
        const fr = pts.map((q) => V3(x + 0.03, q.y, z - q.x)); fr.push(fr[0].clone());
        c.tube(pearl, fr, 0.03, 60, "#ffd0c8", 6);
        c.box(pearl, x, y0 - 0.06, z - w / 2 - 0.08, x + 0.12, y0, z + w / 2 + 0.08, "#f0b8b8");
      };
      let i = 0;
      for (let z = -1.3; z > FAR + 1.2; z -= BAY) { ocu(z, i); if (z - BAY / 2 > FAR + 1) tall(z - BAY / 2, i); i++; }
    }
    // ================================================== THE LANTERNS (centre line, cords from the vault crown)
    {
      for (let z = -2.6; z > FAR + 2; z -= 3.9) {
        const y = 2.55, x = 0;
        if (inWatermarkOf([2], V3(ARM[0] + x, y, z), 0.3)) continue;
        ARM_LANTERNS.push(V3(x, y, z));
        c.rod(plain, V3(x, y + 0.2, z), V3(x, CEIL + 0.02, z), 0.008, 6, "#3a2a2a");
        c.cyl(brass, 0.06, 0.09, 0.06, 12, TRS(x, y + 0.17, z), "#c8923a");
        c.cyl(brass, 0.1, 0.1, 0.02, 14, TRS(x, y - 0.17, z), "#c8923a");
        for (let k = 0; k < 6; k++) { const a = (k / 6) * TAU; c.rod(brass, V3(x + Math.cos(a) * 0.085, y - 0.16, z + Math.sin(a) * 0.085), V3(x + Math.cos(a) * 0.075, y + 0.14, z + Math.sin(a) * 0.075), 0.008, 5, "#8a6a2a"); }
        c.sph(this.bulbM, TRS(x, y - 0.01, z, 0, 0, 0, [0.06, 0.08, 0.06]), 12, "#ffffff");
      }
    }
    b.build(g, false); c.build(g, false);
    // ================================================== "THOUSANDS": the far teams (instanced silhouettes + sun-facing shadow twins)
    {
      for (let col = -ARMD.ropeHalf; col <= ARMD.ropeHalf; col++) for (let k = FAR_K0; k <= FAR_K1; k++) this.farIdx.push([col, k]);
      const n = this.farIdx.length, Hh = 1.56 * WORKER_SC * 1.06, Ww = Hh * (128 / 192);
      const geo = new THREE.PlaneGeometry(Ww, Hh).translate(0, Hh / 2 - 0.02 * Hh, 0);
      const tex = MT.farWorkerTex(); tex.wrapS = tex.wrapT = THREE.ClampToEdgeWrapping; tex.needsUpdate = true;
      const mat = imat(S, { map: tex, cut: true });
      this.far = new THREE.InstancedMesh(geo, mat, n); this.far.layers.set(NOINK); this.far.frustumCulled = false; this.far.receiveShadow = true;
      g.add(this.far);
      const shMat = new THREE.MeshBasicMaterial({ colorWrite: false, depthWrite: false });
      this.farSh = new THREE.InstancedMesh(geo, shMat, n); this.farSh.castShadow = true; this.farSh.frustumCulled = false;
      this.farSh.customDepthMaterial = new THREE.MeshDepthMaterial({ depthPacking: THREE.RGBADepthPacking, map: tex, alphaTest: 0.5 });
      g.add(this.farSh);
      this.setFar(0);
    }
    this.root.traverse((o) => { o.frustumCulled = false; });
  }
  /** the far teams' pose at frame f: leaning back + the yank (twitchK: out of step per rope) */
  private setFar(f: number) {
    if (f === this.lastF) return;
    this.lastF = f;
    const m = new THREE.Matrix4(), q = new THREE.Quaternion(), e = new THREE.Euler(), p = V3(0, 0, 0), s = V3(1, 1, 1);
    this.farIdx.forEach(([col, k], i) => {
      const y = twitchK(col, k, f), sole = teamSoles(col, k), jit = (((col * 7 + k * 13) % 5 + 5) % 5 - 2) * 0.012;
      p.set(sole[0], sole[1], sole[2] + 0.06 * y);
      e.set(0.16 + 0.22 * y + jit, 0, 0, "YXZ"); q.setFromEuler(e); m.compose(p, q, s); this.far.setMatrixAt(i, m);
      e.set(0.16 + 0.22 * y + jit, Math.PI / 2, 0, "YXZ"); q.setFromEuler(e); m.compose(p, q, s); this.farSh.setMatrixAt(i, m);
    });
    this.far.instanceMatrix.needsUpdate = true; this.farSh.instanceMatrix.needsUpdate = true;
  }
  update(id: number, t: number, f: number) {
    const S = this.S, rg = RIG;
    const W = (x: number, y: number, z: number) => V3(ARM[0] + x, ARM[1] + y, ARM[2] + z);
    S.u.uOpen.value = 1; S.u.uTT.value = t; S.u.uFogCap.value = 0.85; S.u.uSpSh.value = 0; S.u.uDK.value = 0; S.u.uMapK.value = 0.9;
    (S.u.uO.value as THREE.Vector3).set(...ARM);
    (S.u.uBA0.value as THREE.Vector3).set(-HW, 0, FAR); (S.u.uBA1.value as THREE.Vector3).set(HW, CEIL, FRONT);
    (S.u.uBB0.value as THREE.Vector3).set(0, 0, 0); (S.u.uBB1.value as THREE.Vector3).set(0, 0, 0);
    S.u.uAO.value = 0.8; (S.u.uSpC.value as THREE.Vector3).set(0, 0, 0);
    (S.u.uLf.value as THREE.Vector3[]).forEach((L) => L.set(0, 0, 0));
    (S.u.uSD.value as THREE.Vector3).copy(worldSun(id));
    setAperture(S, 0, null); setAperture(S, 1, null);
    // soft light / shade bands down the hall (the window bays): a STATIC pattern
    (S.u.uBand.value as THREE.Vector4).set(ARM[2] - 0.7, 1.35, 0, rg.band);
    (S.u.uSC.value as THREE.Vector3).set(...rg.sun);
    const L: LDef[] = ARM_LANTERNS.slice(0, 7).map((p) => ({ p: W(p.x, p.y - 0.05, p.z), c: rg.lan, r: 2.2 }));
    L.push({ p: W(-HW + 0.6, 2.2, -3), c: [0.5, 0.3, 0.22], r: 5 });     // the warm glow off the near windows
    L.push({ p: W(0, 1.4, 3.2), c: [0.12, 0.12, 0.2], r: 5 });           // a cool camera-side fill
    setLights(S, L, rg.au, rg.ad);
    (this.bulbM.uniforms.uEm.value as THREE.Vector3).set(3.4, 2.7, 1.6);
    if (id === 2) this.setFar(Math.round(f));
  }
}
