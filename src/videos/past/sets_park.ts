// OWNER: agent a (sets). THE PARK (local to PARK; shots 1 + 4, look "golden" = THE LOOP). World-lit (bridge two-tone: the look's lit /
// shade colours + the world sun's shadow map), so cast, props, body and set agree. (Ported from the finished "Bones" golden park: the same
// BEAN_L / TREE_C layout.)
//   THE LAWN: a soft painted park lawn (lawnTex: tufts + clover; daisies + the flower bed are props'), flat round BEAN, THE "LIVE" BOARD + PAL,
//     gently rolling out to a BROW ~9 m behind them (browZ), then falling away (a smooth S-curve) to a hazy VALLEY of patchwork fields
//     (fieldsTex) with a little FAR TOWN (pastel houses, terracotta roofs, a round teal-domed tower, NO text) + round valley trees, soft
//     lilac FAR HILLS kept LOW under THE SUN LINE (bearing 281 / el 6: the sun disc reads whole), a few soft golden CLOUDS (NOINK, off the
//     sun, out of the hook band of C1hook, off the watermark corner).
//   THE PARK TREES: round lollipop trees + low round hedges along the brow, screen-left + far right; NONE right behind THE FLOWER (C1flower
//     sees a calm lawn + the plain far hills under the stamp) and none in front of THE SUN DISC.
//   THE SHADE TREE at TREE_C: a tapered trunk + a big round lumpy canopy (rimMat: warm back-light rim + leaf translucency from the low sun);
//     any canopy lump that would show in the watermark corner (inWatermark, every park camera incl. the glides) is dropped.
//   ONE FALLING LEAF (loop-safe: cyc(f, 0.5), equal at 0 and 688) screen-right below the "?" puff, clear of every face.
// The ground, hills + town never cast sun shadows (only the trees + hedges do: long shadows toward the lens).
import * as THREE from "three";
import { PARK, PS_PAL, cycSin, cyc } from "./story";
import { PARKD, inWatermark } from "./sets_layout";
import { Bat, TRS, lump } from "./sets_kit";
import { hm, rimMat, vn, heightGrid, spread } from "./sets_mat";
import { rng, cloudHD, CLOUD_GOLD } from "../bridge/paint";
import { NOINK } from "../bridge/ink";
import { lawnTex, fieldsTex, leafTex } from "./sets_pstex";

const H = PARKD;
const C = (h: string) => new THREE.Color(h);
const sm01 = (x: number) => { const u = Math.max(0, Math.min(1, x)); return u * u * (3 - 2 * u); };
/** the brow (z where the park lawn starts to fall away) at x */
const browZ = (x: number) => -8.6 + 0.014 * x * x;
/** valley floor level */
const VALLEY_Y = -15;
/** ground height (local) */
export const parkH = (x: number, z: number) => {
  const u = browZ(x) - z, r = Math.hypot(x - 1, z + 0.4);
  const bump = 0.08 * (vn(x * 0.3 + 3, z * 0.3) - 0.5) * sm01((r - 4.2) / 2.5);
  if (u <= 0) return bump;
  const fall = VALLEY_Y * sm01(u / 26) + (u > 26 ? 1.6 * (vn(x * 0.02, z * 0.02) - 0.5) * sm01((u - 26) / 30) : 0);
  return bump * (1 - sm01(u / 2)) + fall;
};
/** the sun line test (seen from C1hook): true when a thing at (x, z) of half width w sits within ~deg (horizontally) of the low sun */
const SB = (H.sunBearing * Math.PI) / 180, SUNH = new THREE.Vector2(Math.cos(SB), Math.sin(SB));
const nearSun = (x: number, z: number, w: number, deg = 9) => {
  const along = (x + 0.14) * SUNH.x + (z - 3.9) * SUNH.y, side = Math.abs((x + 0.14) * SUNH.y - (z - 3.9) * SUNH.x) - w;
  return along > 1 && (Math.atan2(Math.max(0, side), along) * 180) / Math.PI < deg;
};
/** C1flower's backdrop (the butterfly's path + the "ALREADY HAPPENED" stamp up top): no brow tree right behind THE FLOWER (a calm lawn +
 *  plain far hills there) */
const behindExhibit = (x: number, w: number) => x + w > -1.6 && x - w < 0.2;
const WP = (x: number, y: number, z: number) => new THREE.Vector3(PARK[0] + x, PARK[1] + y, PARK[2] + z);
const LEAF: [number, number, number] = [0.66, -0.9, 0];

export class ParkShell {
  root = new THREE.Group();
  private canopy = new THREE.Group();
  private leaves: THREE.Mesh[] = [];
  constructor() {
    const g = new THREE.Group(); g.position.set(...PARK); this.root.add(g);
    // ---------------- THE GROUND: park lawn -> brow -> slope -> valley ----------------
    const xs = spread(8, 0.5, 520, 1.13, 40), zs = spread(10, 0.4, 520, 1.1, 30).filter((z) => z < 14).sort((a, b) => b - a);   // descending z: faces up
    const slopeC = C("#eef4c8"), farC = C("#d8e4b8"), nearC = C("#f2ffd8");
    const ground = heightGrid(xs, zs, parkH, (x, z, _y, c) => {
      const u = browZ(x) - z, n = vn(x * 0.25, z * 0.25);
      c.setRGB(1, 1, 1).multiplyScalar(0.9 + 0.14 * n);
      if (u < 0) c.lerp(nearC, 0.12 * sm01(-u / 6));        // the lit near lawn a touch warmer
      if (u > 0) c.lerp(slopeC, sm01(u / 6)).lerp(farC, sm01((u - 60) / 200));
    }, 2);
    const lawn = new THREE.Mesh(ground, hm("psParkLawn", { map: lawnTex(), vertexColors: true }));
    lawn.receiveShadow = true; lawn.castShadow = false; lawn.frustumCulled = false; g.add(lawn);
    // the valley patchwork fields (only the flat valley floor keeps them)
    const fxs = spread(30, 10, 520, 1.15, 60), fzs = spread(30, 10, 520, 1.15, 60).filter((z) => z < -24).sort((a, b) => b - a);
    const fg = heightGrid(fxs, fzs, (x, z) => parkH(x, z) + 0.12, () => undefined, 70);
    const fieldMesh = new THREE.Mesh(fg, hm("psParkFields", { map: fieldsTex() }));
    fieldMesh.receiveShadow = true; fieldMesh.frustumCulled = false; g.add(fieldMesh);
    { const p = fg.getAttribute("position") as THREE.BufferAttribute;
      for (let i = 0; i < p.count; i++) { const x = p.getX(i), z = p.getZ(i); if (browZ(x) - z < 28) p.setY(i, parkH(x, z) - 0.5); }
      fg.computeVertexNormals(); }

    // ---------------- THE FAR TOWN (valley floor, ~200-260 m out, left of the view) ----------------
    const B = new Bat(), r = rng(281), vc = hm("psParkTown", { vertexColors: true });
    const walls = ["#f8e2c4", "#f4cfb4", "#fbe8d4", "#f2d6c8", "#ffe4b8"], roofs = ["#d0604a", "#c04e4e", "#e07a50", "#b85a5a", "#d88a5a"];
    const house = (x: number, z: number, w: number, d: number, h: number, ry: number) => {
      const y = parkH(x, z) - 0.3, wc = walls[Math.floor(r() * walls.length)], rc = roofs[Math.floor(r() * roofs.length)];
      B.add(new THREE.BoxGeometry(w, h, d), vc, TRS(x, y + h / 2, z, ry), wc);
      const rg = new THREE.CylinderGeometry(w * 0.6, w * 0.6, d * 1.06, 3, 1); rg.rotateX(Math.PI / 2); rg.rotateZ(Math.PI / 2);
      B.add(rg, vc, TRS(x, y + h + w * 0.14, z, ry, 0, 0, [1, 0.55, 1]), rc);
      for (const s of [-0.22, 0.22]) B.add(new THREE.PlaneGeometry(w * 0.18, h * 0.22), vc, TRS(x + Math.cos(ry) * s * w, y + h * 0.6, z + d / 2 + 0.03, ry), "#fff2c0");
    };
    for (let i = 0; i < 40; i++) {
      const x = -95 + r() * 85, z = -205 - r() * 55, w = 3.5 + r() * 2.5, d = 3.5 + r() * 2.5, h = 3 + r() * 3, ry = (r() - 0.5) * 0.5;
      if (!nearSun(x, z, 4)) house(x, z, w, d, h, ry);
    }
    { const x = -48, z = -232, y = parkH(x, z) - 0.3;                                     // a round tower with a teal dome (no clock, no text)
      B.add(new THREE.CylinderGeometry(2.0, 2.2, 11, 14), vc, TRS(x, y + 5.5, z), "#f6dcc4");
      B.add(new THREE.SphereGeometry(2.3, 14, 8, 0, Math.PI * 2, 0, Math.PI / 2), vc, TRS(x, y + 11, z), "#5aa0a0"); }
    const treeC = ["#4aa050", "#3e9048", "#5ab25a", "#6ab860"];
    for (let i = 0; i < 90; i++) {
      const x = -150 + r() * 280, z = -150 - r() * 140, s = 1.6 + r() * 1.8;
      if (nearSun(x, z, s)) continue;
      const y = parkH(x, z);
      if (y > -8) continue;
      B.add(lump(s, s * 1.15, s, 40 + i, 0.1, 10, false), vc, TRS(x, y + s * 1.1, z), treeC[i % 4]);
    }
    // ---------------- THE FAR HILLS (lilac, soft; low near the sun line) ----------------
    const hillC = ["#a894cc", "#9a8ac8", "#b4a0d0", "#8e86c4"];
    for (let i = 0; i < 16; i++) {
      const a = -1.15 + (i / 15) * 2.3 + (r() - 0.5) * 0.08, d = 360 + r() * 110, x = Math.sin(a) * d, z = -Math.cos(a) * d;
      const ht = nearSun(x, z, 60, 12) ? 11 + r() * 5 : 20 + r() * 16, w = 70 + r() * 70;
      B.add(lump(w, ht, w * 0.55, 90 + i, 0.08, 18, true), vc, TRS(x, VALLEY_Y - 2, z, a), hillC[i % 4]);
    }
    B.build(g, false);

    // ---------------- THE SHADE TREE (TREE_C) + the park trees + hedges along the brow ----------------
    const leafM = rimMat("psParkLeaf", { vertexColors: true, rim: 1.1, trans: 0.4, rimCol: "#ffb066", transCol: "#d8ff70" });
    const barkM = hm("psParkBark", { color: PS_PAL.trunk });
    const T = new Bat(), tc = H.tree;
    T.add(new THREE.CylinderGeometry(0.17, 0.28, 2.6, 10), barkM, TRS(tc[0], 1.3, tc[2]));
    T.add(new THREE.CylinderGeometry(0.07, 0.12, 0.9, 8), barkM, TRS(tc[0] + 0.3, 2.2, tc[2] + 0.05, 0, 0, -0.7));
    const L = new Bat(), lc = ["#4aa04e", "#3e9448", "#58ac54", "#46a04c"];
    // a big round lumpy canopy, its lower lumps reaching toward the lens side (they frame the buddy screen-left)
    const blobs: [number, number, number, number][] = [
      [0, 3.25, 0, 1.25], [-0.75, 2.95, 0.25, 0.95], [0.8, 2.95, -0.1, 0.95], [0.15, 3.95, -0.1, 0.9], [-0.5, 3.75, -0.5, 0.8], [0.55, 3.7, 0.4, 0.75],
      [0.0, 2.65, 0.6, 0.8], [1.15, 2.55, 0.35, 0.6], [1.45, 2.2, 0.7, 0.45],
    ];
    blobs.forEach(([dx, y, dz, s], i) => {
      if (inWatermark(WP(tc[0] + dx, y, tc[2] + dz), s * 1.2)) return;   // (generous: no canopy sliver at the frame's top-left edge)
      L.add(lump(s, s * 0.92, s, 300 + i, 0.14, 16, false), leafM, TRS(tc[0] + dx, y, tc[2] + dz), lc[i % 4]);
    });
    // the park trees on the brow: [x, dz behind the brow, size] (none behind THE EXHIBIT, none on the sun line)
    const parkTrees: [number, number, number][] = [
      [-1.9, 0.6, 0.9], [-3.6, 1.4, 1.2], [-5.4, 0.4, 1.05], [-7.6, 1.8, 1.3], [-9.8, 0.8, 1.1], [-12.5, 2.2, 1.4],
      [7.0, 1.6, 1.15], [9.2, 0.6, 1.3], [11.6, 2.0, 1.2], [14.0, 0.8, 1.4],
    ];
    parkTrees.forEach(([x, dz, s], i) => {
      const z = browZ(x) - 0.3 + dz * 0.25, y0 = parkH(x, z);
      if (nearSun(x, z, s * 1.1, 6) || behindExhibit(x, s * 1.2) || inWatermark(WP(x, y0 + 2.4 * s, z), s * 1.3)) return;
      T.add(new THREE.CylinderGeometry(0.09 * s, 0.15 * s, 1.7 * s, 8), barkM, TRS(x, y0 + 0.85 * s, z));
      L.add(lump(s * 1.05, s * 1.1, s, 700 + i, 0.12, 14, false), leafM, TRS(x, y0 + 2.25 * s, z), lc[i % 4]);
      L.add(lump(s * 0.7, s * 0.65, s * 0.7, 760 + i, 0.14, 12, false), leafM, TRS(x + 0.55 * s * (i % 2 ? 1 : -1), y0 + 1.85 * s, z + 0.2), lc[(i + 2) % 4]);
    });
    const LH = new Bat();   // the hedges cast NO sun shadow (their long shadows would darken the lawn under the hook)
    for (let i = 0; i < 18; i++) {
      const x = -16 + i * 2.0 + (i % 3) * 0.35, z = browZ(x) - 0.15, s = 0.42 + 0.14 * ((i * 7) % 3);
      if (Math.abs(x + 1.9) < 0.9 || behindExhibit(x, s * 1.5) || inWatermark(WP(x, s * 0.6, z), s)) continue;
      LH.add(lump(s * 1.5, s, s, 500 + i, 0.15, 14, true), leafM, TRS(x, parkH(x, z) - 0.05, z), lc[(i + 1) % 4]);
    }
    T.build(g, true);
    this.canopy.position.set(...PARK);
    L.build(this.canopy, true);
    LH.build(this.canopy, false);
    this.root.add(this.canopy);

    // ---------------- SOFT GOLDEN CLOUDS (NOINK, far, off the sun, above the hook band, off the watermark corner) ----------------
    // [az deg (0 = -z, + = screen-right), el deg, width deg, seed]: inside C1hook's frame only the top-right one (above the hook letters)
    const cl: [number, number, number, number][] = [[8.5, 14.8, 6, 1], [-24, 11, 9, 2], [24, 13, 8, 3], [-40, 8, 10, 5], [38, 9, 9, 4], [-6, 24, 8, 6]];
    for (const [az, el, wDeg, seed] of cl) {
      const D = 700, a = (az * Math.PI) / 180, e = (el * Math.PI) / 180;
      const p = new THREE.Vector3(Math.sin(a) * Math.cos(e) * D, Math.sin(e) * D, -Math.cos(a) * Math.cos(e) * D);
      const w = 2 * D * Math.tan((wDeg * Math.PI) / 360);
      if (inWatermark(p, w * 0.45)) continue;
      const m = new THREE.Mesh(new THREE.PlaneGeometry(w, w / 2), new THREE.MeshBasicMaterial({ map: cloudHD(seed, CLOUD_GOLD), transparent: true, depthWrite: false, fog: false, opacity: 0.85 }));
      m.position.copy(p); m.lookAt(0, p.y, 0); m.layers.set(NOINK); m.frustumCulled = false; m.renderOrder = -0.5;
      g.add(m);
    }
    // ---------------- ONE FALLING LEAF (card mesh, updated per frame) ----------------
    const m = new THREE.Mesh(new THREE.PlaneGeometry(0.1, 0.1), new THREE.MeshBasicMaterial({ map: leafTex(1), transparent: true, depthWrite: false, fog: false, color: new THREE.Color(1.05, 1.0, 0.9) }));
    m.layers.set(NOINK); m.frustumCulled = false; m.renderOrder = 3; this.root.add(m); this.leaves.push(m);
  }
  update(_id: number, _t: number, f: number, cam?: THREE.Camera) {
    // the leaves breathe in the evening breeze (loop-safe: equal at 0 and 688)
    this.canopy.position.set(PARK[0] + 0.012 * cycSin(f, 1), PARK[1], PARK[2] + 0.006 * cycSin(f, 2, 0.25));
    // the falling leaf: one fall per 2 cycles (165.75 frames), world y 1.25 -> 0.15 (below the "?" puff), a lazy side-to-side sway
    this.leaves.forEach((m, i) => {
      const [x0, z0, ph] = LEAF, u = (cyc(f, 0.5) + ph) % 1, sw = Math.sin(2 * Math.PI * (cyc(f, 2) + i * 0.3));
      const y = 1.25 - 1.1 * u, a = sm01(u / 0.1) * (1 - sm01((u - 0.8) / 0.18));
      m.position.set(PARK[0] + x0 + 0.1 * sw, PARK[1] + y, PARK[2] + z0 + 0.04 * sw);
      if (cam) m.quaternion.copy(cam.quaternion);
      m.rotateZ(0.6 * sw + i * 1.7);
      (m.material as THREE.MeshBasicMaterial).opacity = a;
      m.visible = a > 0.01;
    });
  }
}
