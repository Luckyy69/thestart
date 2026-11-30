// OWNER: agent a (sets). THE BRAIN'S EDITING ROOM shell (shot 2), local to EDIT: plum wood panelling under soft pink brain-fold walls,
// a vaulted gyri ceiling with warm hanging lamps, parquet with film offcuts, film cans on shelves ("THAT EMBARRASSING THING (2019)"),
// QUIET: EDITING + an ON AIR lamp, a cork board of storyboards, a coat stand with a beret, and the ARCH (a film-gate arch, "TO: FOREVER")
// onto a long dark ribbed tunnel with a glow at the far end. Light: own shader rig, "outdoor" mode (uOpen): a warm amber projector KEY
// from the front-left reaches every surface and reads the world shadow map (props throw long shadows on the back wall).
import * as THREE from "three";
import { NOINK } from "../bridge/ink";
import { EDIT, Look } from "./story";
import { V3 as v3, C3, Bat, TRS, MM, flat, wallZ, wallX, lump, LSet, lset, imat, setLights, LDef } from "./sets_kit";
import * as DX from "./sets_dtex";
import { EDITD, worldSun, rigAt } from "./sets_layout";

const E = EDITD, BZ = E.backZ, AW = E.arch.w / 2, AH = E.arch.h;
type Rig = { au: C3; ad: C3; sun: C3; lamp: C3; mon: C3; glow: C3; fill: C3; air: number };
const R0: Rig = { au: [0, 0, 0], ad: [0, 0, 0], sun: [0, 0, 0], lamp: [0, 0, 0], mon: [0, 0, 0], glow: [0, 0, 0], fill: [0, 0, 0], air: 1 };
const RIGS: Partial<Record<Look, Rig>> = {
  // inside the brain: a warm amber projector key, plum-navy shade, warm lamps
  edit: { ...R0, au: [0.46, 0.36, 0.6], ad: [0.34, 0.22, 0.27], sun: [3.4, 2.3, 1.1], lamp: [1.5, 0.9, 0.42], mon: [0.3, 0.5, 0.8], glow: [1.1, 0.95, 0.7], fill: [0.28, 0.2, 0.36], air: 1 },
  // "closes the old tab": the warmth drains to a cool, dim grey-blue (still READS)
  poof: { ...R0, au: [0.2, 0.23, 0.36], ad: [0.1, 0.11, 0.17], sun: [1.1, 1.25, 1.7], lamp: [0.35, 0.4, 0.55], mon: [0.12, 0.2, 0.34], glow: [0.4, 0.45, 0.6], fill: [0.16, 0.18, 0.28], air: 0.3 },
};

export class EditShell {
  root = new THREE.Group(); S: LSet = lset();
  private lamps: THREE.Mesh[] = []; private air: THREE.Mesh;
  constructor() {
    const G = this.root, S = this.S;
    G.position.set(...EDIT);
    const b = new Bat(), sh = new Bat();
    const brain = imat(S, { map: DX.brainWallTex(), rep: [0.5, 0.5], rim: 0.1 }), panel = imat(S, { map: DX.panelTex(), spec: 40, specK: 0.3 });
    const parq = imat(S, { map: DX.parquetTex(), spec: 50, specK: 0.4 }), paint = imat(S, { spec: 28, specK: 0.2 });
    const brass = imat(S, { spec: 70, specK: 0.9, rim: 0.3 }), metal = imat(S, { spec: 80, specK: 0.7, rim: 0.15 }), cloth = imat(S, { rim: 0.2 }), plastic = imat(S, { spec: 50, specK: 0.4, rim: 0.1 });
    const wood = imat(S, { map: DX.panelTex(), rep: [2, 2], spec: 30, specK: 0.3 });
    const dark = imat(S, { col: "#150c1a" });
    const pic = (t: THREE.Texture, cut = false) => imat(S, { map: t, spec: 50, specK: 0.2, cut });
    const X0 = E.x0, X1 = E.x1, ZF = 4.2;
    // floor + side walls + back wall (the arch hole) + vault ceiling
    b.add(flat(X0, BZ, X1, ZF, 0), parq);
    sh.box(dark, X0 - 0.15, -0.2, BZ - 0.15, X1 + 0.15, -0.004, ZF);
    sh.add(wallZ(X0, X1, 1.1, E.ceilY, BZ, [[-AW - 0.12, AW + 0.12, 0, AH + 0.5]]), brain);
    sh.add(wallZ(X0, X1, 0, 1.1, BZ, [[-AW - 0.12, AW + 0.12, 0, AH + 0.5]]), panel);
    sh.add(wallX(X0, BZ, ZF, 1.1, E.ceilY), brain); sh.add(wallX(X0, BZ, ZF, 0, 1.1), panel);
    sh.add(wallX(X1, BZ, ZF, 1.1, E.ceilY), brain); sh.add(wallX(X1, BZ, ZF, 0, 1.1), panel);
    sh.box(dark, X0 - 0.15, -0.2, BZ - 0.15, X0 - 0.004, E.ceilY + 0.3, ZF); sh.box(dark, X1 + 0.004, -0.2, BZ - 0.15, X1 + 0.15, E.ceilY + 0.3, ZF);
    sh.box(dark, X0, E.ceilY + 0.1, BZ - 0.15, X1, E.ceilY + 0.3, ZF);
    // the vault: a plane + big gyri ridges hanging (lumps) so the ceiling reads as brain folds
    b.add(flat(X0, BZ, X1, ZF, E.ceilY), brain, undefined, "#c87090");
    for (let i = 0; i < 16; i++) { const x = X0 + 0.7 + i * 0.7, z = -1.6 + ((i * 7) % 5) * 0.9; sh.add(lump(0.7, 0.18, 0.5, 40 + i, 0.3, 14, true), brain, MM(TRS(x, E.ceilY, z, i), TRS(0, 0, 0, 0, Math.PI)), i % 2 ? "#d88aa4" : "#c47890"); }
    // dado rail, skirting, crown
    sh.box(paint, X0, 1.1, BZ, X1, 1.15, BZ + 0.05, "#8a4a5a"); sh.box(paint, X0, 0, BZ, X1, 0.14, BZ + 0.03, "#2a1420");
    sh.box(paint, X0, E.ceilY - 0.12, BZ, X1, E.ceilY, BZ + 0.1, "#8a4a5a");
    // pilasters between the stations
    for (const x of [-4.6, -1.9, 0.9, 2.5, 5.4]) { sh.box(paint, x - 0.09, 0, BZ, x + 0.09, E.ceilY - 0.12, BZ + 0.07, "#7a3e50"); sh.box(paint, x - 0.12, 0, BZ, x + 0.12, 0.2, BZ + 0.09, "#4a2434"); sh.box(paint, x - 0.12, E.ceilY - 0.3, BZ, x + 0.12, E.ceilY - 0.12, BZ + 0.09, "#4a2434"); }
    // THE ARCH: a film-gate frame round the hole (a rounded top via a half torus), a keystone, the sign, and the tunnel behind
    {
      const fy = AH, th = 0.12;
      sh.box(paint, -AW - th, 0, BZ, -AW, fy, BZ + 0.14, "#e8b23a"); sh.box(paint, AW, 0, BZ, AW + th, fy, BZ + 0.14, "#e8b23a");
      sh.box(paint, -AW - th, fy, BZ, AW + th, fy + 0.14, BZ + 0.14, "#e8b23a");
      for (let i = 0; i < 6; i++) { sh.box(paint, -AW - th - 0.001, 0.15 + i * 0.27, BZ + 0.14, -AW - th + 0.04, 0.27 + i * 0.27, BZ + 0.145, "#2a1420"); sh.box(paint, AW + th - 0.04, 0.15 + i * 0.27, BZ + 0.14, AW + th + 0.001, 0.27 + i * 0.27, BZ + 0.145, "#2a1420"); }   // sprocket holes
      b.plane(pic(DX.edSignTex("forever")), 1.5, 0.75, TRS(0, fy + 0.55, BZ + 0.05));
      sh.box(paint, -0.75, fy + 0.15, BZ, 0.75, fy + 0.18, BZ + 0.04, "#4a2434");
      // the tunnel: floor, walls, ceiling to z -30, ribs every 1.6 m, a glow at the far end
      const L = 30;
      sh.box(dark, -AW, -0.2, BZ - L, AW, -0.004, BZ);
      sh.box(dark, -AW - 0.12, -0.2, BZ - L, -AW - 0.004, AH + 0.3, BZ); sh.box(dark, AW + 0.004, -0.2, BZ - L, AW + 0.12, AH + 0.3, BZ); sh.box(dark, -AW, AH + 0.004, BZ - L, AW, AH + 0.3, BZ);
      b.add(flat(-AW, BZ - L, AW, BZ, 0.0), imat(S, { col: "#3a2230", spec: 60, specK: 0.5 }));
      for (let i = 0; i < 18; i++) { const z = BZ - 0.8 - i * 1.6, c = i % 2 ? "#6a3a4e" : "#e8b23a"; sh.box(paint, -AW, 0, z, -AW + 0.05, AH, z + 0.14, c); sh.box(paint, AW - 0.05, 0, z, AW, AH, z + 0.14, c); sh.box(paint, -AW, AH - 0.05, z, AW, AH, z + 0.14, c); }
      const far = new THREE.Mesh(new THREE.PlaneGeometry(AW * 2, AH), new THREE.MeshBasicMaterial({ color: new THREE.Color(3.2, 2.5, 1.6), fog: false }));
      far.position.set(0, AH / 2, BZ - L + 0.05); far.layers.set(NOINK); far.frustumCulled = false; G.add(far);
    }
    // stations' wall dressing: QUIET: EDITING + ON AIR lamp (right of the arch), cork board, film-can shelves, coat stand + beret, clock
    {
      b.plane(pic(DX.edSignTex("quiet")), 0.8, 0.4, TRS(1.45, 2.3, BZ + 0.03));
      const on = new THREE.Mesh(new THREE.PlaneGeometry(0.5, 0.25), new THREE.MeshBasicMaterial({ map: DX.edSignTex("onair"), color: new THREE.Color(1.5, 1.2, 1.2), fog: false })); on.position.set(2.15, 2.3, BZ + 0.05); on.layers.set(NOINK); on.frustumCulled = false; G.add(on); this.lamps.push(on);
      sh.box(paint, 1.88, 2.14, BZ, 2.42, 2.46, BZ + 0.03, "#1a1018");
      b.plane(pic(DX.corkTex()), 1.5, 1.1, TRS(3.0, 2.15, BZ + 0.03)); sh.box(paint, 2.24, 1.58, BZ, 3.76, 2.74, BZ + 0.025, "#6a3e22");
      // the film-can shelves: 3 boards x 4 cans (face-out discs, the label atlas)
      const atlas = DX.canAtlasTex(); const canM = (i: number) => { const t = atlas.clone(); t.needsUpdate = true; t.repeat.set(0.25, 0.5); t.offset.set((i % 4) * 0.25, 0.5 - Math.floor(i / 4) * 0.5); return imat(S, { map: t, spec: 70, specK: 0.5, rim: 0.2 }); };
      const mats = Array.from({ length: 8 }, (_, i) => canM(i));
      for (let r = 0; r < 3; r++) { const y = 0.5 + r * 0.55; sh.box(wood, -4.95, y - 0.03, BZ, -3.55, y, BZ + 0.3); sh.box(paint, -4.95, y, BZ, -4.92, y + 0.4, BZ + 0.3, "#4a2434"); sh.box(paint, -3.58, y, BZ, -3.55, y + 0.4, BZ + 0.3, "#4a2434");
        for (let c = 0; c < 4; c++) { const i = (r * 3 + c * 2 + r) % 8; sh.add(new THREE.CylinderGeometry(0.15, 0.15, 0.07, 22), mats[i], TRS(-4.77 + c * 0.35, y + 0.17, BZ + 0.22, 0, Math.PI / 2), "#ffffff"); } }
      // a coat stand with a beret + a coat, the offcuts on the floor
      sh.rod(wood, v3(-5.5 + 1.0, 0, -1.6), v3(-4.5, 1.7, -1.6), 0.02, 8, "#4a2434");
      for (let k = 0; k < 4; k++) { const a = k * 1.57; sh.rod(brass, v3(-4.5, 1.65, -1.6), v3(-4.5 + Math.cos(a) * 0.16, 1.78, -1.6 + Math.sin(a) * 0.16), 0.011, 6, "#d8a840"); }
      sh.add(new THREE.SphereGeometry(0.13, 14, 10, 0, 7, 0, Math.PI / 2), cloth, TRS(-4.5 + 0.16, 1.8, -1.6, 0, 0, 0.3, [1, 0.5, 1]), "#d8302a");
      sh.add(lump(0.14, 0.4, 0.07, 77, 0.06, 12, false), cloth, TRS(-4.5 - 0.14, 1.25, -1.6), "#3a4a8a");
      for (let k = 0; k < 3; k++) sh.cyl(wood, 0.28, 0.3, 0.04, 16, TRS(-4.5, 0.03, -1.6 + (k - 1) * 0.0, k), "#4a2434");
      const off = imat(S, { map: DX.offcutTex(), cut: true });
      for (let i = 0; i < 9; i++) b.plane(off, 0.6, 0.3, MM(TRS(-4 + i * 1.1, 0.008, 1.9 - (i % 3) * 0.9 + (i % 2) * 0.4, i * 1.3), TRS(0, 0, 0, 0, -Math.PI / 2)));
      b.plane(imat(S, { map: DX.clockTex() }), 0.34, 0.34, TRS(-0.9, 2.75, BZ + 0.03));
    }
    // hanging warm lamps (domes + cords) over the stations: emissive bulbs (NOINK) + dome shades
    for (const x of [-3.2, -0.6, 1.6, 4.1]) {
      sh.rod(metal, v3(x, E.ceilY, 0.0), v3(x, 2.55, 0.0), 0.006, 5, "#2a1420");
      sh.add(new THREE.SphereGeometry(0.22, 18, 10, 0, Math.PI * 2, 0, Math.PI / 2), paint, TRS(x, 2.5, 0.0), "#e8a23a");
      const bulb = new THREE.Mesh(new THREE.SphereGeometry(0.06, 12, 8), new THREE.MeshBasicMaterial({ color: new THREE.Color(3, 2.2, 1.2), fog: false })); bulb.position.set(x, 2.46, 0.0); bulb.layers.set(NOINK); bulb.frustumCulled = false; G.add(bulb); this.lamps.push(bulb);
    }
    this.air = this.lamps[0];
    b.build(G); sh.build(G, true);
    G.traverse((o) => { o.frustumCulled = false; });
  }
  update(id: number, t: number, f: number) {
    const S = this.S, rg = rigAt(RIGS, id, f) ?? (RIGS.edit as Rig), sun = worldSun(id);
    S.u.uMapK.value = 1; S.u.uOpen.value = 1; S.u.uDK.value = 0;
    (S.u.uSD.value as THREE.Vector3).copy(sun); (S.u.uSC.value as THREE.Vector3).set(...rg.sun);
    for (const i of [0, 1]) (S.u.uWB.value as THREE.Vector4[])[i].w = 0;
    (S.u.uO.value as THREE.Vector3).set(...EDIT);
    (S.u.uBA0.value as THREE.Vector3).set(E.x0, 0, BZ); (S.u.uBA1.value as THREE.Vector3).set(E.x1, E.ceilY, 4.2);
    (S.u.uBB0.value as THREE.Vector3).set(0, 0, 0); (S.u.uBB1.value as THREE.Vector3).set(0, 0, 0);
    S.u.uAO.value = 0.5; S.u.uTT.value = t; S.u.uFogCap.value = 0.2; S.u.uSpSh.value = 0; (S.u.uSpC.value as THREE.Vector3).set(0, 0, 0);
    const L: LDef[] = [-3.2, -0.6, 1.6, 4.1].map((x) => ({ p: v3(x, 2.3, 0.3), c: rg.lamp, r: 2.6 }));
    L.push({ p: v3(4.3, 1.9, -1.2), c: rg.mon, r: 2.2 }, { p: v3(0, 0.9, -3.2), c: rg.glow, r: 2.4 }, { p: v3(0.5, 1.5, 4.0), c: rg.fill, r: 7 }, { p: v3(-2.5, 0.9, 1.5), c: rg.fill.map((v) => v * 0.7) as C3, r: 3 });
    setLights(S, L, rg.au, rg.ad);
    const on = (this.lamps[0].material as THREE.MeshBasicMaterial);
    for (const m of this.lamps.slice(1)) (m.material as THREE.MeshBasicMaterial).color.setRGB(3 * (0.15 + 0.85 * rg.air), 2.2 * (0.15 + 0.85 * rg.air), 1.2 * (0.3 + 0.7 * rg.air));
    void on; void v3;
  }
}
