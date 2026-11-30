// OWNER: agent a (sets). THE LAB (shot 4), local to LAB: mint walls over white tiles, two test LANES (A: no door, B: door) running
// away from the camera with START lines + distance ticks, a low glass divider, SPOON pedestals with velvet cushions, the BOARD on the
// back wall ("DOORWAY EFFECT . TEST 1", 6:5 like the cupboard so portal 1's doors match it), two window bays either side of it
// (a low warm sun through them lays long bright bands across lane B), benches with beakers, a "BRAIN FUEL" coffee machine, a clock.
import * as THREE from "three";
import { NOINK } from "../bridge/ink";
import { LAB, BOARD_L, BOARD_W, Look } from "./story";
import { V3 as v3, C3, Bat, TRS, MM, flat, wallZ, wallX, LSet, lset, imat, setLights, setAperture, LDef } from "./sets_kit";
import * as TX from "./sets_tex";
import * as DX from "./sets_dtex";
import { LABD, LANES, SPOON_PADS, WINDOWS, LAB_BAYS, worldSun, rigAt } from "./sets_layout";

const L0 = LABD, BZ = L0.backZ, WY0 = 1.15, WY1 = 2.55, BH = (BOARD_W * 6) / 5;
type Rig = { au: C3; ad: C3; sun: C3; win: C3; bounce: C3; fill: C3; panel: C3 };
const R0: Rig = { au: [0, 0, 0], ad: [0, 0, 0], sun: [0, 0, 0], win: [0, 0, 0], bounce: [0, 0, 0], fill: [0, 0, 0], panel: [0, 0, 0] };
const RIGS: Partial<Record<Look, Rig>> = {
  lab: { ...R0, au: [0.42, 0.52, 0.68], ad: [0.52, 0.5, 0.46], sun: [4.6, 3.5, 1.9], win: [0.6, 0.5, 0.35], bounce: [0.4, 0.28, 0.14], fill: [0.34, 0.36, 0.46], panel: [0.7, 0.72, 0.7] },
};
export class Lab {
  root = new THREE.Group(); S: LSet = lset();
  constructor() {
    const G = this.root, S = this.S, W3 = WINDOWS[3];
    G.position.set(...LAB);
    const b = new Bat(), sh = new Bat();
    const tile = imat(S, { map: DX.labTileTex(), rep: [1, 1], spec: 80, specK: 0.5 }), mint = imat(S, { map: DX.labMintTex(), rim: 0.05 }), floor = imat(S, { map: DX.labFloorTex(), rep: [1 / 1.2, 1 / 1.2], spec: 90, specK: 0.5 });
    const paint = imat(S, { spec: 30, specK: 0.2 }), steel = imat(S, { spec: 90, specK: 0.9, rim: 0.2 }), glass = imat(S, { spec: 90, specK: 1, rim: 0.6 }), plastic = imat(S, { spec: 50, specK: 0.4, rim: 0.1 });
    const cloth = imat(S, { rim: 0.2 }), dark = imat(S, { col: "#1a2a30" });
    const pic = (t: THREE.Texture) => imat(S, { map: t, spec: 60, specK: 0.3 });
    const ZF = 4.4;
    b.add(flat(L0.x0, BZ, L0.x1, ZF, 0), floor);
    sh.box(dark, L0.x0 - 0.12, -0.2, BZ - 0.12, L0.x1 + 0.12, -0.004, ZF);
    const holes = LAB_BAYS.map(([a, c]) => [a, c, WY0, WY1]);
    sh.add(wallZ(L0.x0, L0.x1, 1.3, L0.ceilY, BZ, holes), mint); sh.add(wallZ(L0.x0, L0.x1, 0, 1.3, BZ, holes), tile);
    sh.add(wallZ(L0.x0 - 0.12, L0.x1 + 0.12, -0.2, L0.ceilY + 0.2, BZ - 0.12, holes), mint);
    for (const x of [L0.x0, L0.x1]) { sh.add(wallX(x, BZ, ZF, 1.3, L0.ceilY), mint); sh.add(wallX(x, BZ, ZF, 0, 1.3), tile); }
    sh.box(dark, L0.x0 - 0.12, -0.2, BZ - 0.12, L0.x0 - 0.004, L0.ceilY + 0.2, ZF); sh.box(dark, L0.x1 + 0.004, -0.2, BZ - 0.12, L0.x1 + 0.12, L0.ceilY + 0.2, ZF);
    sh.box(dark, L0.x0, L0.ceilY + 0.004, BZ - 0.12, L0.x1, L0.ceilY + 0.2, ZF);
    b.add(flat(L0.x0, BZ, L0.x1, ZF, L0.ceilY), paint, undefined, "#f2f6f4");
    sh.box(paint, L0.x0, 1.3, BZ, L0.x1, 1.34, BZ + 0.03, "#7fb8a0"); sh.box(paint, L0.x0, 0, BZ, L0.x1, 0.12, BZ + 0.02, "#6a8a94"); sh.box(paint, L0.x0, L0.ceilY - 0.1, BZ, L0.x1, L0.ceilY, BZ + 0.06, "#f2f6f4");
    // window bays: reveals, sills, frames, glazing bars; a view behind
    for (const [a, c] of LAB_BAYS) {
      sh.box(paint, a, WY0, BZ - 0.12, a + 0.02, WY1, BZ, "#f4faf8"); sh.box(paint, c - 0.02, WY0, BZ - 0.12, c, WY1, BZ, "#f4faf8"); sh.box(paint, a, WY1, BZ - 0.12, c, WY1 + 0.02, BZ, "#f4faf8"); sh.box(paint, a, WY0 - 0.02, BZ - 0.12, c, WY0, BZ + 0.1, "#f4faf8");
      for (const [x0, y0, x1, y1] of [[a - 0.07, WY0, a, WY1 + 0.07], [c, WY0, c + 0.07, WY1 + 0.07], [a - 0.07, WY1, c + 0.07, WY1 + 0.07]]) sh.box(paint, x0, y0, BZ, x1, y1, BZ + 0.025, "#4a7a9a");
      const mx = (a + c) / 2; sh.box(paint, mx - 0.014, WY0, BZ - 0.08, mx + 0.014, WY1, BZ - 0.05, "#f4faf8");
      for (const y of [WY0 + (WY1 - WY0) / 3, WY0 + (2 * (WY1 - WY0)) / 3]) sh.box(paint, a, y - 0.014, BZ - 0.08, c, y + 0.014, BZ - 0.05, "#f4faf8");
      const v = new THREE.Mesh(new THREE.PlaneGeometry(4.4, 3.5), new THREE.MeshBasicMaterial({ map: DX.clampT(TX.viewTex("day")), fog: false })); v.position.set(mx, 1.9, -5.2); v.layers.set(NOINK); v.frustumCulled = false; G.add(v);
    }
    // THE BOARD (portal 1 lands on it)
    { const bx = BOARD_L[0], by = BOARD_L[1], z = BOARD_L[2] + 0.025;
      sh.box(paint, bx - BOARD_W / 2 - 0.05, by - BH / 2 - 0.05, BZ, bx + BOARD_W / 2 + 0.05, by + BH / 2 + 0.05, BZ + 0.02, "#9aa8b4");
      b.plane(pic(DX.boardTex()), BOARD_W, BH, TRS(bx, by, z));
      sh.box(paint, bx - BOARD_W / 2, by - BH / 2 - 0.09, BZ, bx + BOARD_W / 2, by - BH / 2 - 0.05, BZ + 0.08, "#9aa8b4");
      for (const [dx, c] of [[-0.3, "#d8302a"], [0, "#3a6ad0"], [0.3, "#2f8a4a"]] as [number, string][]) sh.cyl(plastic, 0.01, 0.01, 0.12, 8, TRS(bx + dx, by - BH / 2 - 0.075, BZ + 0.05, 0, 0, Math.PI / 2), c);
    }
    // the lanes: coloured runways + low rails, START line, a glass divider; the spoon pedestals
    LANES.forEach((n, i) => {
      const geo = new THREE.PlaneGeometry(n.w, n.z0 - n.z1); geo.rotateX(-Math.PI / 2); geo.translate(n.x, 0.007, (n.z0 + n.z1) / 2);
      b.add(geo, imat(S, { map: DX.laneTex(i ? "B" : "A"), spec: 40, specK: 0.2 }));
      for (const s of [-1, 1]) sh.box(paint, n.x + s * (n.w / 2 + 0.012) - 0.012, 0, n.z1, n.x + s * (n.w / 2 + 0.012) + 0.012, 0.03, n.z0, "#ffffff");
    });
    sh.box(glass, -0.012, 0, LANES[0].z1 + 0.2, 0.012, 0.5, LANES[0].z0 - 0.1, "#bfe8ff");
    sh.box(steel, -0.02, 0.5, LANES[0].z1 + 0.2, 0.02, 0.52, LANES[0].z0 - 0.1, "#d8dce4");
    for (const p of SPOON_PADS) {
      sh.rbox(paint, 0.3, p[1] - 0.04, 0.3, 0.02, TRS(p[0], (p[1] - 0.04) / 2, p[2]), "#f2f6f4", 2);
      sh.cyl(cloth, 0.12, 0.13, 0.04, 20, TRS(p[0], p[1] - 0.02, p[2]), "#c8302a");
    }
    // benches along both side walls: beakers, flasks, a microscope; the coffee machine; signs; a clock; a poster
    for (const s of [-1, 1]) {
      const x = s * (L0.x1 - 0.3);
      sh.box(paint, x - 0.28, 0.85, -2.2, x + 0.28, 0.9, 0.4, "#2a3a44"); sh.box(paint, x - 0.26, 0.12, -2.18, x + 0.26, 0.85, 0.38, "#f2f6f4");
      for (const z of [-1.5, -0.7]) b.plane(pic(DX.kDoorTex()), 0.5, 0.6, MM(TRS(x - s * 0.27, 0.48, z, -s * Math.PI / 2), TRS(0, 0, 0)));
      [[-1.9, "#e84a5a", 0.09], [-1.6, "#4ac8e8", 0.12], [-1.2, "#7ae84a", 0.1], [-0.4, "#f2c83a", 0.14], [0.0, "#c84ae8", 0.1]].forEach(([z, c, h], k) => {
        const zz = z as number, hh = h as number;
        sh.lathe(glass, [[0.001, 0], [0.04, 0], [0.045, hh * 0.8], [0.03, hh], [0.001, hh * 0.97]], TRS(x + (k % 2 ? 0.1 : -0.08), 0.9, zz), 16, "#e8f6ff");
        sh.cyl(plastic, 0.036, 0.036, hh * 0.55, 14, TRS(x + (k % 2 ? 0.1 : -0.08), 0.9 + hh * 0.28, zz), c as string);
      });
    }
    { const x = 1.9;
      sh.rbox(plastic, 0.4, 0.55, 0.36, 0.04, TRS(x, 0.9 + 0.275, -1.9), "#3a3040", 3); b.plane(pic(DX.labSignTex("fuel")), 0.3, 0.15, TRS(x - 0.0, 1.3, -1.9 + 0.185, 0.0));
      sh.cyl(steel, 0.05, 0.05, 0.1, 12, TRS(x - 0.06, 0.98, -1.74), "#f4f0e8");
      b.plane(pic(DX.labSignTex("lanes")), 0.7, 0.35, TRS(-1.4, 2.35, BZ + 0.03)); b.plane(pic(DX.labSignTex("norun")), 0.5, 0.25, TRS(1.4, 2.7, BZ + 0.03));
      b.plane(pic(DX.labClockTex()), 0.32, 0.32, TRS(-1.0, 2.8, BZ + 0.03));
      b.plane(pic(DX.labSignTex("poster")), 0.32, 0.4, MM(TRS(-L0.x1 + 0.01, 1.9, -1.0, Math.PI / 2), TRS(0, 0, 0))); }
    // ceiling light panels (emissive)
    for (const z of [-1.2, 1.2]) { const m = new THREE.Mesh(new THREE.PlaneGeometry(1.4, 0.5), new THREE.MeshBasicMaterial({ color: new THREE.Color(1.6, 1.7, 1.6), fog: false })); m.rotation.x = Math.PI / 2; m.position.set(0, L0.ceilY - 0.004, z); m.layers.set(NOINK); m.frustumCulled = false; G.add(m); }
    void W3;
    b.build(G); sh.build(G, true);
    G.traverse((o) => { o.frustumCulled = false; });
  }
  update(id: number, t: number, f: number) {
    const S = this.S, rg = rigAt(RIGS, id, f) ?? (RIGS.lab as Rig), sun = worldSun(id), W3 = WINDOWS[3];
    S.u.uMapK.value = 1; S.u.uOpen.value = 0; S.u.uDK.value = 0;
    (S.u.uSD.value as THREE.Vector3).copy(sun); (S.u.uSC.value as THREE.Vector3).set(...rg.sun);
    setAperture(S, 0, { c: v3(W3.c[0], (WY0 + WY1) / 2, W3.c[2]), n: v3(0, 0, 1), u: v3(1, 0, 0), v: v3(0, 1, 0), hw: 2.5, hh: (WY1 - WY0) / 2 - 0.02, bays: 2, pier: 0.75, arch: false, cols: 2, rows: 3, bar: 0.016 });
    setAperture(S, 1, null);
    (S.u.uLf.value as THREE.Vector3[]).forEach((L) => L.set(0, 0, 0)); for (let i = 0; i < 8; i++) (S.u.uBl.value as number[])[i] = 0;
    (S.u.uO.value as THREE.Vector3).set(...LAB);
    (S.u.uBA0.value as THREE.Vector3).set(L0.x0, 0, BZ); (S.u.uBA1.value as THREE.Vector3).set(L0.x1, L0.ceilY, 4.4);
    (S.u.uBB0.value as THREE.Vector3).set(0, 0, 0); (S.u.uBB1.value as THREE.Vector3).set(0, 0, 0);
    S.u.uAO.value = 0.5; S.u.uTT.value = t; S.u.uFogCap.value = 0.2; S.u.uSpSh.value = 0; (S.u.uSpC.value as THREE.Vector3).set(0, 0, 0);
    const L: LDef[] = [
      { p: v3(-1.25, 1.85, BZ + 0.5), c: rg.win, r: 1.8 }, { p: v3(1.25, 1.85, BZ + 0.5), c: rg.win, r: 1.8 },
      { p: v3(0, 2.8, -1.2), c: rg.panel, r: 3.2 }, { p: v3(0, 2.8, 1.2), c: rg.panel, r: 3.2 },
      { p: v3(0.3, 0.3, 0.2), c: rg.bounce, r: 2.0 }, { p: v3(0, 1.4, 4.0), c: rg.fill, r: 6 },
    ];
    setLights(S, L, rg.au, rg.ad);
    void MM; void wallX;
  }
}
