// OWNER: agent a (sets). THE PICNIC (local to PARK; shots 1 + 5, look "golden" = THE LOOP). World-lit (bridge two-tone: the look's lit /
// shade colours + the world sun's shadow map), so cast, props and set agree.
//   THE HILLTOP: a soft painted lawn (lawnTex: tufts + clover dabs; daisies are props'), flat round BEAN + the blanket, its BROW curving
//     round behind the tree + the blanket (browZ), then falling away (a smooth S-curve) to a hazy VALLEY of patchwork fields
//     (fieldsTex) with a little FAR TOWN (pastel houses, terracotta roofs, a round-roofed tower, NO text) + round valley trees, soft lilac
//     FAR HILLS kept LOW under THE SUN LINE (bearing 282 / el 6: hills near it stay low so THE SUN DISC reads whole), a few soft golden
//     CLOUDS (cloudHD CLOUD_GOLD: NOINK, kept ABOVE the hook band of C1hook + off the sun).
//   THE SHADE TREE at TREE_C: a tapered trunk + a big round lumpy canopy (rimMat: warm back-light rim + leaf translucency from the low sun),
//     casting its LONG shadow toward camera-left; canopy lumps that would show in the watermark corner are dropped (inWatermark).
//   A few round bushes + small trees along the brow sides (depth), never behind BEAN's head or THE THOUGHT BUBBLE.
//   Keep clear: BEAN, the blanket + basket spots (props'), THE THOUGHT BUBBLE, the hook band in C1hook, the watermark corner.
// The ground, hills + town never cast sun shadows (only the trees + bushes do: no self-shadowed hill).
// THE LOOP: the only idle (the canopy's leaf sway) is a pure function of cycSin(f) (equal at 0 and 687).
import * as THREE from "three";
import { PARK, SM_PAL, cycSin } from "./story";
import { PARKD, inWatermark } from "./sets_layout";
import { Bat, TRS, lump } from "./sets_kit";
import { hm, rimMat, vn, heightGrid, spread } from "./sets_mat";
import { rng, cloudHD, CLOUD_GOLD } from "../bridge/paint";
import { NOINK } from "../bridge/ink";
import { lawnTex, fieldsTex, repT } from "./sets_smtex";

const H = PARKD;
const C = (h: string) => new THREE.Color(h);
const sm01 = (x: number) => { const u = Math.max(0, Math.min(1, x)); return u * u * (3 - 2 * u); };
/** the hill brow (z where the top starts to fall away) at x */
const browZ = (x: number) => -3.7 + 0.011 * x * x;
/** valley floor level */
const VALLEY_Y = -15;
/** ground height (local) */
export const parkH = (x: number, z: number) => {
  const u = browZ(x) - z, r = Math.hypot(x, z + 0.6);
  const bump = 0.05 * (vn(x * 0.35 + 3, z * 0.35) - 0.5) * sm01((r - 3.2) / 2.5);
  if (u <= 0) return bump;
  const fall = VALLEY_Y * sm01(u / 26) + (u > 26 ? 1.6 * (vn(x * 0.02, z * 0.02) - 0.5) * sm01((u - 26) / 30) : 0);
  return bump * (1 - sm01(u / 2)) + fall;
};
/** the sun line test: true when a thing at (x, z) of half width w sits within ~9 deg (horizontally) of the low sun from the hilltop */
const SB = (H.sunBearing * Math.PI) / 180, SUNH = new THREE.Vector2(Math.cos(SB), Math.sin(SB));
const nearSun = (x: number, z: number, w: number) => {
  const along = x * SUNH.x + z * SUNH.y, side = Math.abs(x * SUNH.y - z * SUNH.x) - w;
  return along > 1 && (Math.atan2(Math.max(0, side), along) * 180) / Math.PI < 9;
};

export class ParkShell {
  root = new THREE.Group();
  private canopy = new THREE.Group();
  constructor() {
    const g = new THREE.Group(); g.position.set(...PARK); this.root.add(g);
    // ---------------- THE GROUND: hilltop lawn -> brow -> slope -> valley ----------------
    const xs = spread(7, 0.5, 520, 1.13, 40), zs = spread(4, 0.4, 520, 1.1, 30).filter((z) => z < 14).sort((a, b) => b - a);   // descending z: faces up
    const slopeC = C("#eef4c8"), farC = C("#d8e4b8");
    const ground = heightGrid(xs, zs, parkH, (x, z, _y, c) => {
      const u = browZ(x) - z, n = vn(x * 0.25, z * 0.25);
      c.setRGB(1, 1, 1).multiplyScalar(0.9 + 0.14 * n);
      if (u > 0) c.lerp(slopeC, sm01(u / 6)).lerp(farC, sm01((u - 60) / 200));
    }, 2);
    const lawn = new THREE.Mesh(ground, hm("smParkLawn", { map: lawnTex(), vertexColors: true }));
    lawn.receiveShadow = true; lawn.castShadow = false; lawn.frustumCulled = false; g.add(lawn);
    // the valley patchwork fields: a second grid just above the slope foot (fades in by vertex colour over the slope's lower part)
    const fxs = spread(30, 10, 520, 1.15, 60), fzs = spread(30, 10, 520, 1.15, 60).filter((z) => z < -22).sort((a, b) => b - a);
    const fg = heightGrid(fxs, fzs, (x, z) => parkH(x, z) + 0.12, () => undefined, 70);
    const fieldMesh = new THREE.Mesh(fg, hm("smParkFields", { map: fieldsTex() }));
    fieldMesh.receiveShadow = true; fieldMesh.frustumCulled = false; g.add(fieldMesh);
    // hide the fields where they would poke out above the slope (only the flat valley floor keeps them)
    { const p = fg.getAttribute("position") as THREE.BufferAttribute;
      for (let i = 0; i < p.count; i++) { const x = p.getX(i), z = p.getZ(i); if (browZ(x) - z < 28) p.setY(i, parkH(x, z) - 0.5); }
      fg.computeVertexNormals(); }

    // ---------------- THE FAR TOWN (valley floor, ~110-150 m out, a touch left of the view) ----------------
    const B = new Bat(), r = rng(282), vc = hm("smParkTown", { vertexColors: true });
    const walls = ["#f8e2c4", "#f4cfb4", "#fbe8d4", "#f2d6c8", "#ffe4b8"], roofs = ["#d0604a", "#c04e4e", "#e07a50", "#b85a5a", "#d88a5a"];
    const house = (x: number, z: number, w: number, d: number, h: number, ry: number) => {
      const y = parkH(x, z) - 0.3, wc = walls[Math.floor(r() * walls.length)], rc = roofs[Math.floor(r() * roofs.length)];
      B.add(new THREE.BoxGeometry(w, h, d), vc, TRS(x, y + h / 2, z, ry), wc);
      const rg = new THREE.CylinderGeometry(w * 0.6, w * 0.6, d * 1.06, 3, 1); rg.rotateX(Math.PI / 2); rg.rotateZ(Math.PI / 2);
      B.add(rg, vc, TRS(x, y + h + w * 0.14, z, ry, 0, 0, [1, 0.55, 1]), rc);
      for (const s of [-0.22, 0.22]) B.add(new THREE.PlaneGeometry(w * 0.18, h * 0.22), vc, TRS(x + Math.cos(ry) * s * w, y + h * 0.6, z + d / 2 + 0.03, ry), "#fff2c0");
    };
    for (let i = 0; i < 34; i++) {
      const x = -78 + r() * 70, z = -205 - r() * 50, w = 3.5 + r() * 2.5, d = 3.5 + r() * 2.5, h = 3 + r() * 3, ry = (r() - 0.5) * 0.5;
      if (!nearSun(x, z, 4)) house(x, z, w, d, h, ry);
    }
    { const x = -40, z = -228, y = parkH(x, z) - 0.3;                                    // a round tower with a teal dome (no clock, no text)
      B.add(new THREE.CylinderGeometry(2.0, 2.2, 11, 14), vc, TRS(x, y + 5.5, z), "#f6dcc4");
      B.add(new THREE.SphereGeometry(2.3, 14, 8, 0, Math.PI * 2, 0, Math.PI / 2), vc, TRS(x, y + 11, z), "#5aa0a0"); }
    const treeC = ["#4aa050", "#3e9048", "#5ab25a", "#6ab860"];
    for (let i = 0; i < 70; i++) {
      const x = -140 + r() * 250, z = -85 - r() * 190, s = 1.4 + r() * 1.6, skip = r() < 0.6;
      if (x / Math.max(1, -z) > -0.03 && x / Math.max(1, -z) < 0.27) continue;   // keep the thought bubble's backdrop calm (C1hook)
      if (nearSun(x, z, s) || (x > -80 && x < -6 && z < -200 && z > -258 && skip)) continue;
      const y = parkH(x, z);
      if (y > -6) continue;
      B.add(lump(s, s * 1.15, s, 40 + i, 0.1, 10, false), vc, TRS(x, y + s * 1.1, z), treeC[i % 4]);
    }
    // ---------------- THE FAR HILLS (lilac, soft; low near the sun line) ----------------
    const hillC = ["#a894cc", "#9a8ac8", "#b4a0d0", "#8e86c4"];
    for (let i = 0; i < 16; i++) {
      const a = -1.15 + (i / 15) * 2.3 + (r() - 0.5) * 0.08, d = 360 + r() * 110, x = Math.sin(a) * d, z = -Math.cos(a) * d;
      const ht = nearSun(x, z, 60) ? 16 + r() * 6 : 30 + r() * 26, w = 70 + r() * 70;
      B.add(lump(w, ht, w * 0.55, 90 + i, 0.08, 18, true), vc, TRS(x, VALLEY_Y - 2, z, a), hillC[i % 4]);
    }
    B.build(g, false);

    // ---------------- THE SHADE TREE (TREE_C) + bushes / small trees along the brow ----------------
    const leafM = rimMat("smParkLeaf", { vertexColors: true, rim: 1.1, trans: 0.4, rimCol: "#ffb066", transCol: "#d8ff70" });
    const barkM = hm("smParkBark", { color: SM_PAL.trunk });
    const T = new Bat(), tc = H.tree;
    T.add(new THREE.CylinderGeometry(0.16, 0.26, 2.6, 10), barkM, TRS(tc[0], 1.3, tc[2]));
    T.add(new THREE.CylinderGeometry(0.07, 0.12, 0.9, 8), barkM, TRS(tc[0] + 0.3, 2.2, tc[2] + 0.05, 0, 0, -0.7));
    const L = new Bat(), lc = ["#4aa04e", "#3e9448", "#58ac54", "#46a04c"];
    const blobs: [number, number, number, number][] = [
      [0, 3.25, 0, 1.25], [-0.75, 2.95, 0.25, 0.95], [0.8, 2.95, -0.1, 0.95], [0.15, 3.95, -0.1, 0.9], [-0.5, 3.75, -0.5, 0.8], [0.55, 3.7, 0.4, 0.75],
      [0.0, 2.65, 0.6, 0.8], [1.15, 2.55, 0.35, 0.6],
    ];
    blobs.forEach(([dx, y, dz, s], i) => {
      if (inWatermark(new THREE.Vector3(PARK[0] + tc[0] + dx, PARK[1] + y, PARK[2] + tc[2] + dz), s * 0.9)) return;
      L.add(lump(s, s * 0.92, s, 300 + i, 0.14, 16, false), leafM, TRS(tc[0] + dx, y, tc[2] + dz), lc[i % 4]);
    });
    const bush: [number, number, number][] = [[-5.3, -1.7, 0.55], [3.6, -3.4, 0.6], [4.4, -2.4, 0.45], [-6.5, -3.0, 0.7], [6.8, -4.6, 0.8], [-9.5, -5.5, 1.2], [9.0, -2.0, 0.9]];
    bush.forEach(([x, z, s], i) => {
      if (inWatermark(new THREE.Vector3(PARK[0] + x, PARK[1] + parkH(x, z) + s * 0.7, PARK[2] + z), s)) return;
      L.add(lump(s * 1.2, s, s, 500 + i, 0.15, 14, true), leafM, TRS(x, parkH(x, z) - 0.05, z), lc[(i + 1) % 4]);
    });
    const small: [number, number, number][] = [[-8.0, -8.5, 1.3], [7.5, -9.0, 1.1], [-12.5, -6.5, 1.6], [12.0, -7.5, 1.4]];
    small.forEach(([x, z, s], i) => {
      const y0 = parkH(x, z);
      if (nearSun(x, z, s) || inWatermark(new THREE.Vector3(PARK[0] + x, PARK[1] + y0 + s * 2.1, PARK[2] + z), s * 1.2)) return;
      T.add(new THREE.CylinderGeometry(0.1 * s, 0.16 * s, 1.6 * s, 8), barkM, TRS(x, y0 + 0.8 * s, z));
      L.add(lump(s, s * 1.05, s, 700 + i, 0.12, 14, false), leafM, TRS(x, y0 + 2.1 * s, z), lc[i % 4]);
    });
    T.build(g, true);
    this.canopy.position.set(...PARK);
    L.build(this.canopy, true);
    this.root.add(this.canopy);

    // ---------------- SOFT GOLDEN CLOUDS (NOINK, far, above the hook band of C1hook, off the sun) ----------------
    const cl: [number, number, number, number][] = [[7.5, 16.6, 7, 1], [-24, 14, 9, 2], [26, 15, 8, 3], [-40, 9, 10, 4], [44, 10, 9, 5]];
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
    // the leaves breathe in the evening breeze (loop-safe: equal at 0 and 687)
    this.canopy.position.set(PARK[0] + 0.012 * cycSin(f, 1), PARK[1], PARK[2] + 0.006 * cycSin(f, 2, 0.25));
  }
}
