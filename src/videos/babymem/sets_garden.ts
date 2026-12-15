// OWNER: agent a (sets). THE GARDEN (local to GARDEN; shots 1 + 5, look "golden" = THE LOOP). World-lit (bridge two-tone: the look's lit /
// shade colours + the world sun's shadow map), so cast, props and set agree.
//   THE LAWN: a soft painted lawn (lawnTex: tufts, clover, a few daisies) with gentle MOWN STRIPES (vertex colour), rolling gently up into
//     a meadow behind the hedge, out to a FAR TREE LINE (round lumps, LOW in the centre sector so the hook band of C1hook only ever has soft
//     sky behind it) and soft lilac FAR HILLS (kept LOW on THE SUN LINE: bearing 282 / el 6, so THE SUN DISC reads whole in C5photo).
//   THE FLOWER BORDER (BORDER_Z): a curved bed of soft plum soil with leafy mounds + ROUND blooms (peach / coral / lilac / butter, never
//     spiky), behind BEAN; THE HEDGE (HEDGE_Z): a low clipped hedge with a leafy skin + a warm backlit rim (rimMat).
//   THE SHED (SHED_C): sage-green planks, a blue shingle gable roof, a little window (a pot plant), a door with a round knob.
//   THE APPLE TREE (TREE_C): a tapered trunk, a big round lumpy canopy (warm back-light rim + leaf translucency) with red apples; casts its
//     LONG shadow toward camera-left. Canopy lumps that would show in the watermark corner are dropped (inWatermark).
//   A plum tree + round bushes screen-right (depth for C5photo), a few soft golden CLOUDS (NOINK, off the sun, above the hook band).
// The ground + far trees + hills never cast sun shadows (the hedge, shed, trees, bushes + border mounds do: long blue shadows to the lens).
// THE LOOP: the only idles (the canopy's leaf sway, the border's bloom nod) are pure functions of cycSin(f) (equal at 0 and 718).
import * as THREE from "three";
import { GARDEN, cycSin } from "./story";
import { GARDEND, inWatermark } from "./sets_layout";
import { Bat, TRS, lump } from "./sets_kit";
import { hm, rimMat, vn, heightGrid, spread, sm } from "./sets_mat";
import { rng, cloudHD, CLOUD_GOLD } from "../bridge/paint";
import { NOINK } from "../bridge/ink";
import { lawnTex, hedgeTex, plankTex, shingleTex, shedWinTex, soilTex, repT } from "./sets_bmtex";

const H = GARDEND;
const C = (h: string) => new THREE.Color(h);
const W = (x: number, y: number, z: number) => new THREE.Vector3(GARDEN[0] + x, GARDEN[1] + y, GARDEN[2] + z);
/** the flower border's centre line (z at x): a gentle curve bowing back at the sides */
export const borderZ = (x: number) => H.borderZ - 0.045 * x * x;
const HEDGE_H = 0.92, HEDGE_D = 0.7;
/** ground height (local): flat lawn round the action, rolling meadow behind the hedge, a gentle rise to the far tree line */
export const gardenH = (x: number, z: number) => {
  const back = sm((-z - 3.5) / 6);
  return back * (0.35 * (vn(x * 0.08 + 7, z * 0.08) - 0.5) + 0.25 * sm((-z - 10) / 25)) + 0.03 * (vn(x * 0.6, z * 0.6) - 0.5) * sm((Math.hypot(x, z) - 3.5) / 3);
};
/** the sun line test (from the garden cameras ~ (0.1, 2.5)): true when a thing at (x, z) of half width w sits within ~10 deg (horizontally)
 *  of the low sun */
const SB = (H.sunBearing * Math.PI) / 180, SUNH = new THREE.Vector2(Math.cos(SB), Math.sin(SB));
const nearSun = (x: number, z: number, w: number) => {
  const ox = x - 0.1, oz = z - 2.5, along = ox * SUNH.x + oz * SUNH.y, side = Math.abs(ox * SUNH.y - oz * SUNH.x) - w;
  return along > 1 && (Math.atan2(Math.max(0, side), along) * 180) / Math.PI < 10;
};
/** the C1hook centre sector (the hook band + the "?" puff sit over it): far things there stay low */
const hookSector = (x: number, z: number) => z < -5 && Math.abs(x) / Math.max(1, -z + 3.7) < 0.3;

export class GardenShell {
  root = new THREE.Group();
  private canopy = new THREE.Group();
  private blooms = new THREE.Group();
  constructor() {
    const g = new THREE.Group(); g.position.set(...GARDEN); this.root.add(g);
    const r = rng(282);
    // ---------------- THE LAWN (mown stripes: soft vertex-colour bands) ----------------
    const xs = spread(9, 0.35, 520, 1.13, 40), zs = spread(6, 0.35, 520, 1.1, 30).filter((z) => z < 16).sort((a, b) => b - a);
    const farC = C("#e6efc4"), meadowC = C("#f2f0c0");
    const ground = heightGrid(xs, zs, gardenH, (x, z, _y, c) => {
      const stripe = Math.abs(x) < 9 && z > -2.4 ? (Math.floor((x + 40) / 0.9) % 2 ? 1.05 : 0.95) : 1;
      c.setRGB(1, 1, 1).multiplyScalar((0.92 + 0.12 * vn(x * 0.3, z * 0.3)) * stripe);
      if (z < -3) c.lerp(meadowC, 0.25 * sm((-z - 3) / 5)).lerp(farC, sm((-z - 30) / 200));
    }, 2);
    const lawn = new THREE.Mesh(ground, hm("bmGLawn", { map: lawnTex(), vertexColors: true }));
    lawn.receiveShadow = true; lawn.castShadow = false; lawn.frustumCulled = false; g.add(lawn);

    // ---------------- THE FLOWER BORDER (a curved bed, round soft blooms) ----------------
    const B = new Bat(), leafM = rimMat("bmGLeaf", { vertexColors: true, rim: 1.1, trans: 0.4, rimCol: "#ffb066", transCol: "#d8ff70" });
    const soilM = hm("bmGSoil", { map: repT(soilTex(), 1, 1) });
    { const pts: THREE.Vector3[] = []; for (let x = -4.2; x <= 4.21; x += 0.3) pts.push(new THREE.Vector3(x, 0, borderZ(x)));
      const pos: number[] = [], uv: number[] = [], idx: number[] = [];
      pts.forEach((p, i) => { for (const s of [-1, 1]) { pos.push(p.x, 0.012, p.z + s * 0.36); uv.push(p.x, s * 0.36); } if (i) { const a = (i - 1) * 2; idx.push(a, a + 1, a + 2, a + 1, a + 3, a + 2); } });
      const sg = new THREE.BufferGeometry(); sg.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3)); sg.setAttribute("uv", new THREE.Float32BufferAttribute(uv, 2)); sg.setIndex(idx); sg.computeVertexNormals();
      if ((sg.getAttribute("normal") as THREE.BufferAttribute).getY(0) < 0) { sg.setIndex(idx.map((_, k) => idx[k - (k % 3) + [0, 2, 1][k % 3]])); sg.computeVertexNormals(); }
      const sm2 = new THREE.Mesh(sg, soilM); sm2.receiveShadow = true; sm2.frustumCulled = false; g.add(sm2); }
    const leafC = ["#58a850", "#4a9a4a", "#66b45a"], bloomC = ["#ff9a6a", "#ff5a6a", "#b070f0", "#ffd030", "#ff70a8", "#ff8ad0"];
    const BL = new Bat(), bloomM = hm("bmGBloom", { vertexColors: true });
    for (let i = 0; i < 34; i++) {
      const x = -4.0 + i * 0.245 + (r() - 0.5) * 0.08, z = borderZ(x) + (r() - 0.5) * 0.3, s = 0.2 + 0.1 * r();
      B.add(lump(s * 1.2, s * 1.1, s, 40 + i, 0.15, 12, true), leafM, TRS(x, 0, z), leafC[i % 3]);
      const n = 2 + Math.floor(r() * 3);
      for (let k = 0; k < n; k++) {
        const bx = x + (r() - 0.5) * s * 1.6, bz = z + (r() - 0.3) * s, by = s * (0.85 + 0.6 * r()), bs = 0.07 + 0.045 * r(), c = bloomC[Math.floor(r() * bloomC.length)];
        BL.add(new THREE.SphereGeometry(1, 10, 7), bloomM, TRS(bx, by, bz, 0, 0, 0, [bs, bs * 0.8, bs]), c);
        BL.add(new THREE.SphereGeometry(1, 8, 5), bloomM, TRS(bx, by + bs * 0.55, bz + 0.01, 0, 0, 0, bs * 0.38), "#ffd84a");
      }
    }
    // ---------------- THE HEDGE (low, clipped, a soft leafy skin + backlit rim) ----------------
    const hedgeM = rimMat("bmGHedge", { map: repT(hedgeTex(), 1, 1), vertexColors: true, rim: 0.9, trans: 0.25, rimCol: "#ffb066", transCol: "#d8ff70" });
    for (let x = -12; x < 12; x += 1.5) {
      const cx = x + 0.75, y0 = gardenH(cx, H.hedgeZ);
      B.rbox(hedgeM, 1.56, HEDGE_H, HEDGE_D, 0.26, TRS(cx, y0 + HEDGE_H / 2 - 0.04, H.hedgeZ + 0.03 * Math.sin(x * 1.7), 0.02 * Math.sin(x * 2.3)), ["#5cae54", "#56a84e", "#62b25a"][Math.abs(Math.round(x / 1.5)) % 3], 4);
    }
    // ---------------- THE SHED (sage planks, blue shingle gable) ----------------
    const SH = { x: H.shed[0], z: H.shed[2], w: 1.7, d: 1.45, h: 1.75, ridge: 2.4 };
    const plankM = hm("bmGPlank", { map: repT(plankTex(), 1, 0.5), vertexColors: true });
    const roofM = hm("bmGShingle", { map: repT(shingleTex(), 1.4, 1.4), vertexColors: true });
    const trimM = hm("bmGTrim", { vertexColors: true });
    B.box(plankM, SH.x - SH.w / 2, 0, SH.z - SH.d / 2, SH.x + SH.w / 2, SH.h, SH.z + SH.d / 2, "#9cc8a0");
    { // gable ends (triangles) + the roof slabs + the ridge
      const yb = SH.h, yt = SH.ridge, tri = new THREE.BufferGeometry();
      tri.setAttribute("position", new THREE.Float32BufferAttribute([-SH.w / 2, yb, 0, SH.w / 2, yb, 0, 0, yt, 0], 3)); tri.setAttribute("uv", new THREE.Float32BufferAttribute([0, 0, 1, 0, 0.5, 0.6], 2)); tri.computeVertexNormals();
      B.add(tri, plankM, TRS(SH.x, 0, SH.z + SH.d / 2), "#9cc8a0");
      B.add(tri.clone(), plankM, TRS(SH.x, 0, SH.z - SH.d / 2, Math.PI), "#9cc8a0");
      const run = Math.hypot(SH.w / 2 + 0.15, SH.ridge - SH.h), ang = Math.atan2(SH.ridge - SH.h, SH.w / 2 + 0.15);
      for (const s of [-1, 1]) B.box(roofM, -run / 2, -0.04, -SH.d / 2 - 0.16, run / 2, 0.04, SH.d / 2 + 0.16, "#6a8ad8", TRS(SH.x + s * (SH.w / 4 + 0.04), (SH.h + SH.ridge) / 2 + 0.04, SH.z, 0, 0, -s * ang));
      B.cyl(trimM, 0.05, 0.05, SH.d + 0.36, 8, TRS(SH.x, SH.ridge + 0.06, SH.z, 0, Math.PI / 2), "#4a62b0");
    }
    B.box(trimM, SH.x + 0.08, 0, SH.z + SH.d / 2, SH.x + 0.68, 1.45, SH.z + SH.d / 2 + 0.04, "#7aa884");          // the door
    B.sph(trimM, TRS(SH.x + 0.6, 1.05, SH.z + SH.d / 2 + 0.06, 0, 0, 0, 0.04), 10, "#ffd060");                   // its round knob
    { const wm = hm("bmGShedWin", { map: shedWinTex() });
      B.box(trimM, SH.x - 0.66, 0.84, SH.z + SH.d / 2, SH.x - 0.12, 1.4, SH.z + SH.d / 2 + 0.03, "#fff4e0");
      B.add(new THREE.PlaneGeometry(0.46, 0.48), wm, TRS(SH.x - 0.39, 1.12, SH.z + SH.d / 2 + 0.035));
      B.box(trimM, SH.x - 0.7, 0.8, SH.z + SH.d / 2, SH.x - 0.08, 0.85, SH.z + SH.d / 2 + 0.1, "#fff4e0"); }
    for (const s of [-1, 1]) B.box(trimM, SH.x + s * SH.w / 2 - 0.05, 0, SH.z + SH.d / 2 - 0.02, SH.x + s * SH.w / 2 + 0.05, SH.h, SH.z + SH.d / 2 + 0.04, "#fff4e0");

    // ---------------- THE APPLE TREE (TREE_C) + the plum tree + bushes ----------------
    const barkM = hm("bmGBark", { vertexColors: true }), T = new Bat(), L = new Bat();
    const fruitM = hm("bmGApple", { vertexColors: true });
    const tc = H.tree;
    T.add(new THREE.CylinderGeometry(0.17, 0.28, 2.4, 10), barkM, TRS(tc[0], 1.2, tc[2]), "#8a5a3c");
    T.add(new THREE.CylinderGeometry(0.07, 0.13, 1.0, 8), barkM, TRS(tc[0] + 0.32, 2.15, tc[2] + 0.05, 0, 0, -0.7), "#8a5a3c");
    T.add(new THREE.CylinderGeometry(0.06, 0.12, 0.9, 8), barkM, TRS(tc[0] - 0.3, 2.1, tc[2], 0, 0, 0.75), "#8a5a3c");
    const lc = ["#4aa04e", "#3e9448", "#58ac54", "#46a04c"];
    const blobs: [number, number, number, number][] = [
      [0, 3.05, 0, 1.25], [-0.85, 2.8, 0.25, 0.95], [0.9, 2.8, -0.1, 0.95], [0.15, 3.85, -0.1, 0.95], [-0.55, 3.65, -0.5, 0.85], [0.65, 3.6, 0.45, 0.8],
      [0.0, 2.5, 0.65, 0.8], [1.25, 2.4, 0.35, 0.62], [-1.3, 2.35, 0.1, 0.6],
    ];
    blobs.forEach(([dx, y, dz, s], i) => {
      if (inWatermark(W(tc[0] + dx, y, tc[2] + dz), s * 0.9)) return;
      L.add(lump(s, s * 0.92, s, 300 + i, 0.14, 16, false), leafM, TRS(tc[0] + dx, y, tc[2] + dz), lc[i % 4]);
      for (let k = 0; k < 4; k++) {   // apples on the canopy's camera side
        const a = r() * Math.PI * 0.8 + Math.PI * 0.1, e = r() * 0.9 - 0.2, rr2 = s * 0.97;
        const px = tc[0] + dx + Math.cos(a) * Math.cos(e) * rr2, py = y + Math.sin(e) * rr2 * 0.9, pz = tc[2] + dz + Math.sin(a) * Math.cos(e) * rr2;
        if (inWatermark(W(px, py, pz), 0.1)) continue;
        L.add(new THREE.SphereGeometry(0.085, 10, 8), fruitM, TRS(px, py, pz), k % 3 ? "#ff4a4a" : "#ff7a3a");
      }
    });
    const small: [number, number, number, string][] = [[4.4, -5.6, 1.05, "#6aac5a"], [-7.8, -7.5, 1.3, "#4a9a50"], [8.5, -9.0, 1.4, "#58a850"], [-11.5, -5.5, 1.5, "#4aa04e"]];
    small.forEach(([x, z, s, cc], i) => {
      const y0 = gardenH(x, z);
      if (nearSun(x, z, s) || inWatermark(W(x, y0 + s * 2.1, z), s * 1.2)) return;
      T.add(new THREE.CylinderGeometry(0.1 * s, 0.16 * s, 1.6 * s, 8), barkM, TRS(x, y0 + 0.8 * s, z), "#7a5038");
      L.add(lump(s, s * 1.05, s, 700 + i, 0.12, 14, false), leafM, TRS(x, y0 + 2.1 * s, z), cc);
      if (i === 0) for (let k = 0; k < 9; k++) { const a = r() * Math.PI * 0.8 + 0.3, e = r() * 1.0 - 0.3; L.add(new THREE.SphereGeometry(0.07, 8, 6), fruitM, TRS(x + Math.cos(a) * Math.cos(e) * s * 0.97, y0 + 2.1 * s + Math.sin(e) * s, z + Math.sin(a) * Math.cos(e) * s * 0.97), "#a050c0"); }
    });
    const bush: [number, number, number][] = [[2.6, -2.15, 0.45], [3.4, -2.0, 0.38], [-5.6, -1.8, 0.5], [5.8, -3.2, 0.6], [-9.5, -3.0, 0.8], [10, -4.0, 0.9]];
    bush.forEach(([x, z, s], i) => {
      if (inWatermark(W(x, gardenH(x, z) + s * 0.7, z), s)) return;
      L.add(lump(s * 1.2, s, s, 500 + i, 0.15, 14, true), leafM, TRS(x, gardenH(x, z) - 0.03, z), lc[(i + 1) % 4]);
    });

    // ---------------- THE FAR TREE LINE + FAR HILLS (no shadows; low in the hook sector + on the sun line) ----------------
    const F = new Bat(), vc = hm("bmGFar", { vertexColors: true });
    const treeC = ["#5aa858", "#4e9a52", "#6ab460", "#62a864"];
    for (let i = 0; i < 90; i++) {
      const x = -90 + r() * 180, z = -24 - r() * 30;
      let s = 1.6 + r() * 1.8;
      if (hookSector(x, z)) s = 1.1 + r() * 0.5;
      if (nearSun(x, z, s)) s = Math.min(s, 1.15);
      const y = gardenH(x, z);
      F.add(lump(s * 1.2, s * 1.1, s, 40 + i, 0.1, 10, false), vc, TRS(x, y + s * 0.85, z), treeC[i % 4]);
    }
    const hillC = ["#b8a0d4", "#a894cc", "#c0a8d8", "#9a8ac8"];
    for (let i = 0; i < 18; i++) {
      const a = -1.3 + (i / 17) * 2.6 + (r() - 0.5) * 0.08, d = 150 + r() * 60, x = Math.sin(a) * d, z = -Math.cos(a) * d;
      const ht = nearSun(x, z, 25) ? 4 + r() * 3 : hookSector(x, z) ? 6 + r() * 3 : 9 + r() * 10, w = 35 + r() * 35;
      F.add(lump(w, ht, w * 0.55, 90 + i, 0.08, 18, true), vc, TRS(x, -1, z, a), hillC[i % 4]);
    }
    F.build(g, false);
    B.build(g, true);
    BL.build(this.blooms, true);
    this.blooms.position.set(...GARDEN); this.root.add(this.blooms);
    T.build(g, true);
    this.canopy.position.set(...GARDEN);
    L.build(this.canopy, true);
    this.root.add(this.canopy);

    // ---------------- SOFT GOLDEN CLOUDS (NOINK, far, above the hook band of C1hook, off the sun) ----------------
    const cl: [number, number, number, number][] = [[-22, 11, 9, 2], [30, 13, 8, 3], [-44, 8, 10, 4], [48, 9, 9, 5], [-9, 23, 8, 6]];
    for (const [az, el, wDeg, seed] of cl) {
      const D = 700, a = (az * Math.PI) / 180, e = (el * Math.PI) / 180;
      const p = new THREE.Vector3(Math.sin(a) * Math.cos(e) * D, Math.sin(e) * D, -Math.cos(a) * Math.cos(e) * D);
      const w = 2 * D * Math.tan((wDeg * Math.PI) / 360);
      const m = new THREE.Mesh(new THREE.PlaneGeometry(w, w / 2), new THREE.MeshBasicMaterial({ map: cloudHD(seed, CLOUD_GOLD), transparent: true, depthWrite: false, fog: false, opacity: 0.85 }));
      m.position.copy(p); m.lookAt(0, p.y, 0); m.layers.set(NOINK); m.frustumCulled = false; m.renderOrder = -0.5;
      g.add(m);
    }
  }
  update(_id: number, _t: number, f: number, _cam?: THREE.Camera) {
    // the leaves breathe + the blooms nod in the evening breeze (loop-safe: equal at 0 and 718)
    this.canopy.position.set(GARDEN[0] + 0.012 * cycSin(f, 1), GARDEN[1], GARDEN[2] + 0.006 * cycSin(f, 2, 0.25));
    this.blooms.position.set(GARDEN[0] + 0.006 * cycSin(f, 2, 0.1), GARDEN[1], GARDEN[2]);
  }
}
