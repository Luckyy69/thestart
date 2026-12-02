// OWNER: agent a (sets). THE SPINE CAVERN inside BEAN's back (local to SPINE, sets_layout SPINED; shot 2). The TOWER itself is
// interior's (body.ts): this is the warm, painted, fleshy cathedral round it:
//   the PELVIS: a broad ivory bone plinth under the tower (its top = story TOWER_Y0) with two big fan-shaped iliac WINGS,
//   the fleshy rose-amber FLOOR (soft cushiony bumps away from the tower), the BACK WALL of vertical muscle-fibre bundles
//   (calm + smooth right behind the tower: nothing busy behind the cushion faces), back-muscle CURTAINS hanging in folds in the
//   back corners, side walls + a high vault, and the RIBCAGE: ivory rib beams sweeping out of the back wall on both sides and
//   curving forward round the cavern like the ribs of a cathedral (they start well clear of the tower), the warm glowing
//   MEMBRANE in the back-left (the low warm key pours out of it along the world sun line: looks "spine" SUN_BEARING / SUN_EL).
// LIGHT: its own imat rig, OPEN (the warm key reaches every surface; the walls never cast, the ribs, the pelvis + the tower
// do, through the world shadow map): violet-blue shade, a warm bounce at the tower foot, a cool rim from the right.
import * as THREE from "three";
import { NOINK } from "../bridge/ink";
import { SPINE, TOWER_Y0 } from "./story";
import { V3 as v3, Bat, TRS, flat, lump, LSet, lset, imat, setLights, setAperture, curtain } from "./sets_kit";
import { bumpGrid, bumpFn, taperTube } from "./sets_dzkit";
import * as RT from "./sets_rtex";
import { SPINED, worldSun } from "./sets_layout";

const D = SPINED, W = 7.6, BZ = -7.6, FZ = 22, VY = 13;
/** the warm glowing membrane (local): centre + radii (the key light's visible source, back-left) */
export const GLOW_AT: [number, number, number] = [-3.9, 9.8, BZ + 0.35];
const smooth = (x: number) => { const u = Math.max(0, Math.min(1, x)); return u * u * (3 - 2 * u); };

export class SpineShell {
  root = new THREE.Group();
  S: LSet = lset();
  private glowMat: THREE.MeshBasicMaterial;
  constructor() {
    const G = this.root, S = this.S, b = new Bat(), c = new Bat();
    G.position.set(...SPINE);
    const muscle = imat(S, { map: RT.muscleTex(), rep: [1 / 1.6, 1 / 1.6], spec: 30, specK: 0.22, rim: 0.12 });
    const muscleV = imat(S, { map: RT.muscleTex(), rep: [1 / 2.2, 1 / 2.2], spec: 24, specK: 0.15, rim: 0.08 });
    const bone = imat(S, { map: RT.spineBoneTex(), rep: [1 / 1.2, 1 / 1.2], spec: 40, specK: 0.35, rim: 0.3, self: [0.12, 0.1, 0.08] });
    const floorM = imat(S, { map: RT.fleshFloorTex(), rep: [1 / 2, 1 / 2], spec: 50, specK: 0.4, rim: 0.05 });
    const drape = imat(S, { map: RT.muscleTex(), rep: [1 / 1.2, 1 / 1.2], spec: 36, specK: 0.3, rim: 0.25 });
    const n1 = bumpFn(2.3, 1), n2 = bumpFn(5.1, 2.2);
    // ---------------- the FLOOR (soft bumps, flat round the pelvis) ----------------
    b.add(flat(-W - 0.5, BZ - 0.5, W + 0.5, FZ, 0, 64, 90, (x, z) => {
      const r = Math.hypot(x, z), k = smooth((r - 3.2) / 2.5);
      return k * (0.18 * (0.5 + 0.5 * n1(x * 0.8, z * 0.8)) + 0.06 * n2(x * 2, z * 2));
    }), floorM);
    // ---------------- the BACK WALL (vertical muscle bundles, calm behind the tower) + side walls + the vault ----------------
    const backD = (x: number, y: number) => {
      const calm = 0.35 + 0.65 * smooth((Math.abs(x) - 1.8) / 2.5);
      return 0.02 + calm * (0.32 * Math.pow(0.5 + 0.5 * Math.sin(x * 1.9 + 0.4 * Math.sin(y * 0.3)), 1.5) + 0.1 * (0.5 + 0.5 * n1(x * 0.6, y * 0.4)));
    };
    b.add(bumpGrid(-W - 0.5, W + 0.5, -0.2, VY + 1, backD, 0.16), muscle, TRS(0, 0, BZ));
    const sideD = (z: number, y: number) => 0.02 + 0.28 * Math.pow(0.5 + 0.5 * Math.sin(z * 1.4 + 0.5 * Math.sin(y * 0.35)), 1.6) + 0.08 * (0.5 + 0.5 * n2(z * 0.5, y * 0.5));
    // (bumpGrid faces +z; rotated +90 deg its x runs along -z, rotated -90 deg along +z)
    b.add(bumpGrid(-FZ, -(BZ - 0.5), -0.2, VY + 1, (x, y) => sideD(-x, y), 0.25), muscleV, TRS(-W, 0, 0, Math.PI / 2));
    b.add(bumpGrid(BZ - 0.5, FZ, -0.2, VY + 1, sideD, 0.25), muscleV, TRS(W, 0, 0, -Math.PI / 2));
    // the vault: a half-ellipse barrel along z (crown y 20), and its back cap
    {
      const prof: [number, number][] = [];
      for (let i = 0; i <= 24; i++) { const a = Math.PI * (i / 24); prof.push([Math.cos(a) * (W + 0.3), VY + Math.sin(a) * 7]); }
      const pos: number[] = [], idx: number[] = [], uv: number[] = [], nz = 30;
      for (let k = 0; k <= nz; k++) { const z = BZ - 0.3 + ((FZ - BZ + 0.3) * k) / nz; prof.forEach(([x, y], i) => { pos.push(x, y, z); uv.push(z, i * 0.9); }); }
      for (let k = 0; k < nz; k++) for (let i = 0; i < prof.length - 1; i++) { const a = k * prof.length + i, bb = a + 1, cc = a + prof.length, dd = cc + 1; idx.push(a, cc, bb, bb, cc, dd); }
      const g = new THREE.BufferGeometry(); g.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute("uv", new THREE.Float32BufferAttribute(uv, 2)); g.setIndex(idx); g.computeVertexNormals();
      b.add(g, muscleV, undefined, "#b88090");
      const cap = new THREE.Shape(); cap.moveTo(W + 0.3, VY); prof.forEach(([x, y]) => cap.lineTo(x, y)); cap.lineTo(W + 0.3, VY);
      b.add(new THREE.ShapeGeometry(cap, 24), muscleV, TRS(0, 0, BZ - 0.25), "#b88090");
    }
    // ---------------- back-muscle CURTAINS in the back corners (folded drapes from the vault) ----------------
    for (const s of [-1, 1]) {
      b.add(curtain(s < 0 ? -W + 0.2 : 5.1, s < 0 ? -5.1 : W - 0.2, 0.4, VY + 2.5, BZ + 0.75, 0.3, 4.2, s < 0 ? 0.4 : 2.1), drape, undefined, "#ffffff");
      for (const x of s < 0 ? [-6.9, -5.4] : [5.4, 6.9]) c.add(new THREE.TorusGeometry(0.35, 0.12, 8, 18), bone, TRS(x, 2.2, BZ + 0.9, 0, Math.PI / 2), "#f0dcb8");
    }
    // ---------------- the PELVIS: the plinth under the tower + two fan-shaped iliac wings + a sacral ring ----------------
    {
      c.lathe(bone, [[0.001, 0], [2.0, 0], [1.9, 0.12], [1.3, 0.3], [0.95, 0.5], [0.78, TOWER_Y0 - 0.02], [0.001, TOWER_Y0 - 0.02]], TRS(0, 0, 0), 48, "#f4e4c4");
      c.torus(bone, 1.45, 0.1, TRS(0, 0.16, 0, 0, Math.PI / 2), "#e8d0a8", Math.PI * 2, 10);
      for (const s of [-1, 1]) {
        c.add(lump(1.9, 1.75, 0.42, s < 0 ? 31 : 37, 0.1, 28, true), bone, TRS(s * 2.15, 0.15, -0.55, s * 0.5, 0, -s * 0.42), "#f6e8cc");
        c.add(new THREE.TorusGeometry(1.0, 0.13, 10, 28, Math.PI), bone, TRS(s * 2.55, 0.9, -0.5, s * 0.5, 0, -s * 0.42 - (s < 0 ? 0.9 : -0.9) * 0.0), "#fff2dc");
      }
    }
    // ---------------- the RIBCAGE: rib beams out of the back wall, curving forward round both sides ----------------
    {
      const ribs = 7;
      for (let k = 0; k < ribs; k++) {
        const y = 4.6 + k * 1.42;
        for (const s of [-1, 1]) {
          const pts = [v3(s * 2.9, y + 0.2, BZ + 0.3), v3(s * 4.6, y + 0.45, BZ + 1.0), v3(s * 6.4, y, BZ + 3.2), v3(s * 7.2, y - 1.1, BZ + 7.0), v3(s * 7.3, y - 2.4, BZ + 11.5)];
          c.add(taperTube(pts, (u) => 0.3 - 0.1 * u + 0.05 * Math.sin(u * Math.PI), () => new THREE.Color("#f4e6c8"), 90, 14), bone);
          c.sph(bone, TRS(s * 2.9, y + 0.2, BZ + 0.3, 0, 0, 0, [0.42, 0.36, 0.3]), 14, "#f0dcb8");   // the rib head (joint knob)
        }
      }
    }
    // ---------------- the glowing MEMBRANE (back-left): the warm key's visible source ----------------
    {
      const [gx, gy, gz] = GLOW_AT;
      this.glowMat = new THREE.MeshBasicMaterial({ map: membraneTex(), transparent: true, depthWrite: false, fog: false, color: new THREE.Color(1.6, 1.1, 0.6), blending: THREE.AdditiveBlending });
      const m = new THREE.Mesh(new THREE.PlaneGeometry(4.6, 3.8), this.glowMat); m.position.set(gx, gy, gz); m.layers.set(NOINK); m.renderOrder = 2; G.add(m);
      c.add(new THREE.TorusGeometry(1.0, 0.12, 10, 40), muscle, TRS(gx, gy, gz + 0.05, 0, 0, 0, [1.95, 1.6, 1]), "#ffb8a0");
    }
    b.build(G); c.build(G, true);
    G.traverse((o) => { o.frustumCulled = false; });
    void D;
  }
  update(id: number, t: number, _f: number) {
    const S = this.S, sun = worldSun(id);
    S.u.uMapK.value = 1; S.u.uOpen.value = 1; S.u.uTT.value = t; S.u.uFogCap.value = 0.85; S.u.uAO.value = 0; S.u.uSpSh.value = 0;
    (S.u.uSD.value as THREE.Vector3).copy(sun); (S.u.uSC.value as THREE.Vector3).set(3.0, 1.85, 0.85);
    setAperture(S, 0, null); setAperture(S, 1, null);
    (S.u.uO.value as THREE.Vector3).set(...SPINE);
    (S.u.uSpC.value as THREE.Vector3).set(0, 0, 0);
    const P = (x: number, y: number, z: number) => v3(SPINE[0] + x, SPINE[1] + y, SPINE[2] + z);
    const [gx, gy, gz] = GLOW_AT;
    setLights(S, [
      { p: P(gx + 0.6, gy - 0.3, gz + 1.6), c: [2.6, 1.5, 0.62], r: 5.0 },        // the glowing membrane's spill (warm, on the back wall + ribs)
      { p: P(0, 3.0, BZ + 2.4), c: [1.1, 0.62, 0.3], r: 5.5 },                      // warm glow on the wall right behind the tower (calm, soft)
      { p: P(0.6, 0.6, 1.8), c: [0.7, 0.4, 0.18], r: 2.8 },                         // warm bounce off the pelvis at the tower foot
      { p: P(6.0, 11.0, 5.0), c: [0.3, 0.36, 0.78], r: 9.0 },                       // a cool violet-blue rim from the right, high
      { p: P(4.5, 6.0, BZ + 2.5), c: [0.26, 0.3, 0.7], r: 5.0 },                    // blue shade pool on the back-right
      { p: P(0, 15, -4), c: [0.4, 0.22, 0.3], r: 7.0 },                             // a low glow in the vault
      { p: P(-3.0, 5.0, 9.0), c: [0.2, 0.18, 0.36], r: 8.0 },                       // violet fill toward the camera
    ], [0.27, 0.29, 0.7], [0.24, 0.15, 0.2]);
    this.glowMat.color.setRGB(2.6, 1.8, 1.0);
  }
}
/** the membrane: a soft hot oval with veins (additive) */
const membraneTex = () => {
  const cv = document.createElement("canvas"); cv.width = 512; cv.height = 424; const g = cv.getContext("2d")!;
  g.fillStyle = "#000"; g.fillRect(0, 0, 512, 424);
  const gr = g.createRadialGradient(256, 212, 10, 256, 212, 210); gr.addColorStop(0, "rgba(255,240,200,1)"); gr.addColorStop(0.45, "rgba(255,170,90,0.75)"); gr.addColorStop(0.8, "rgba(200,80,60,0.25)"); gr.addColorStop(1, "rgba(0,0,0,0)");
  g.save(); g.scale(1, 424 / 512 * 1.0); g.fillStyle = gr; g.beginPath(); g.ellipse(256, 256, 250, 250, 0, 0, Math.PI * 2); g.fill(); g.restore();
  g.strokeStyle = "rgba(120,30,30,0.45)"; g.lineCap = "round";
  for (let i = 0; i < 9; i++) { const a = (i / 9) * Math.PI * 2; g.lineWidth = 6 - (i % 3); g.beginPath(); g.moveTo(256 + Math.cos(a) * 30, 212 + Math.sin(a) * 25); g.quadraticCurveTo(256 + Math.cos(a + 0.4) * 110, 212 + Math.sin(a + 0.4) * 90, 256 + Math.cos(a + 0.2) * 200, 212 + Math.sin(a + 0.2) * 165); g.stroke(); }
  const t = new THREE.CanvasTexture(cv); t.colorSpace = THREE.SRGBColorSpace; return t;
};
