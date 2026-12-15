// OWNER: agent a (sets). MEMORY LANE (local to LANE; shot 2, look "lane"). World-lit (bridge two-tone + the world sun's shadow map).
//   THE PATH: a WINDING GRAVEL path (gravelTex: warm pebble dots; a darker soft edge band) along LANE_PATH (LANE_W wide), continued past
//     the last contract point in gentle S-bends that carry it out of sight toward the far hills (a real distance, never a floating set).
//   LAVENDER EDGES: soft round lavender clumps (lilac flower dabs on sage, backlit rim) both sides of the path, kept 0.38 m off every
//     signpost (body's) and low (< 0.32 m) along the camera's glide corridor (the path's right half).
//   BEYOND: lawn either side rolling into soft meadow, two low clipped hedges running alongside a few metres off, round trees (a pair
//     framing the bend), the far tree line + soft lilac hills, golden clouds; THE LOW SUN AHEAD (bearing 288 / el 7): its sky patch kept open
//     (far trees + hills stay low on the sun line).
// The FOG BANK over AGE 0-2 + the first-memory glow are lightfx (LaneFx). Not in THE LOOP (shot 2 only): the lavender sway runs on f.
import * as THREE from "three";
import { LANE } from "./story";
import { LANED, inWatermarkLane } from "./sets_layout";
import { Bat, TRS, lump, ribbon } from "./sets_kit";
import { hm, rimMat, vn, heightGrid, spread, sm } from "./sets_mat";
import { rng, cloudHD, CLOUD_GOLD } from "../bridge/paint";
import { NOINK } from "../bridge/ink";
import { lawnTex, hedgeTex, gravelTex, repT } from "./sets_bmtex";

const H = LANED;
const C = (h: string) => new THREE.Color(h);
const W = (x: number, y: number, z: number) => new THREE.Vector3(LANE[0] + x, LANE[1] + y, LANE[2] + z);
/** the path's centre line: the contract points + the far bends (local xz) */
const CURVE = new THREE.CatmullRomCurve3([...H.path.map((p) => new THREE.Vector3(p[0], 0, p[2])), new THREE.Vector3(0.9, 0, -14), new THREE.Vector3(2.4, 0, -19),
  new THREE.Vector3(1.6, 0, -25), new THREE.Vector3(-0.8, 0, -31), new THREE.Vector3(-2.6, 0, -38)], false, "centripetal");
const PTS = CURVE.getSpacedPoints(220);
/** distance (xz) from a point to the path centre line */
const pathD = (x: number, z: number) => { let d = 1e9; for (const p of PTS) d = Math.min(d, Math.hypot(p.x - x, p.z - z)); return d; };
/** ground height (local): flat along the path, gently rolling away from it */
export const laneH = (x: number, z: number) => {
  const d = pathD(x, z);
  return sm((d - 1.2) / 4) * (0.45 * (vn(x * 0.12 + 3, z * 0.12) - 0.4) + 0.4 * sm((-z - 12) / 30));
};
const SB = (H.sunBearing * Math.PI) / 180, SUNH = new THREE.Vector2(Math.cos(SB), Math.sin(SB));
/** within ~11 deg of the low sun as seen from the lane cameras (~(0.3, -1)) */
const nearSun = (x: number, z: number, w: number) => {
  const ox = x - 0.3, oz = z + 1, along = ox * SUNH.x + oz * SUNH.y, side = Math.abs(ox * SUNH.y - oz * SUNH.x) - w;
  return along > 1 && (Math.atan2(Math.max(0, side), along) * 180) / Math.PI < 11;
};
const signClear = (x: number, z: number, r: number) => H.signs.every((s) => Math.hypot(s[0] - x, s[2] - z) > r);

export class LaneShell {
  root = new THREE.Group();
  private lav = new THREE.Group();
  constructor() {
    const g = new THREE.Group(); g.position.set(...LANE); this.root.add(g);
    const r = rng(288);
    // ---------------- THE GROUND ----------------
    const xs = spread(6, 0.3, 520, 1.12, 40), zs = spread(8, 0.3, 520, 1.1, 30).filter((z) => z < 14).sort((a, b) => b - a);
    const farC = C("#e8eec4"), meadowC = C("#f4eebc");
    const ground = heightGrid(xs, zs, laneH, (x, z, _y, c) => {
      c.setRGB(1, 1, 1).multiplyScalar(0.92 + 0.12 * vn(x * 0.3, z * 0.3));
      c.lerp(meadowC, 0.3 * sm((Math.abs(x) - 2) / 6)).lerp(farC, sm((-z - 25) / 200));
    }, 2);
    const lawn = new THREE.Mesh(ground, hm("bmLLawn", { map: lawnTex(), vertexColors: true }));
    lawn.receiveShadow = true; lawn.castShadow = false; lawn.frustumCulled = false; g.add(lawn);
    // ---------------- THE GRAVEL PATH (a soft darker edge band; follows the ground) ----------------
    const rib = ribbon(PTS.map((p) => new THREE.Vector2(p.x, p.z)), H.pathW, 0.014, 0.1, 0.78);
    { const p = rib.getAttribute("position") as THREE.BufferAttribute; for (let i = 0; i < p.count; i++) p.setY(i, laneH(p.getX(i), p.getZ(i)) + 0.014); rib.computeVertexNormals();
      const n = rib.getAttribute("normal") as THREE.BufferAttribute; if (n.getY(0) < 0) { const ix = rib.getIndex()!; const a = Array.from(ix.array); for (let k = 0; k < a.length; k += 3) [a[k + 1], a[k + 2]] = [a[k + 2], a[k + 1]]; rib.setIndex(a); rib.computeVertexNormals(); } }
    const path = new THREE.Mesh(rib, hm("bmLGravel", { map: repT(gravelTex(), 1, 1), vertexColors: true, polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -2 }));
    path.receiveShadow = true; path.frustumCulled = false; g.add(path);
    // ---------------- LAVENDER EDGES ----------------
    const lavM = rimMat("bmLLav", { vertexColors: true, rim: 1.0, trans: 0.35, rimCol: "#ffb070", transCol: "#d8ff90" });
    const flowM = rimMat("bmLLavF", { vertexColors: true, rim: 1.2, trans: 0.5, rimCol: "#ffc890", transCol: "#e8b0ff" });
    const LV = new Bat();
    const L = CURVE.getLength(), fc = ["#9a6ad8", "#8a5ccc", "#b48ae8", "#a878e0"];
    for (let s = 0.15; s < Math.min(L, 30); s += 0.3) {
      const u = s / L, p = CURVE.getPointAt(u), t = CURVE.getTangentAt(u), nx = -t.z, nz = t.x;
      for (const side of [-1, 1]) {
        const off = H.pathW / 2 + 0.2 + 0.05 * Math.sin(s * 3.1 + side), x = p.x + side * nx * off, z = p.z + side * nz * off;
        if (!signClear(x, z, 0.38)) continue;
        const k = 0.8 + 0.4 * r(), rad = 0.2 * k, h = (side > 0 && z > -3.6 ? 0.2 : 0.24) * k, y0 = laneH(x, z) - 0.02;
        LV.add(lump(rad * 1.15, h, rad, 900 + Math.round(s * 10) * 2 + (side > 0 ? 1 : 0), 0.18, 12, true), lavM, TRS(x, y0, z, r() * 6), ["#7aa874", "#6e9e6c", "#86b07a"][Math.floor(r() * 3)]);
        // the flower heads: little round violet buds clustered over the mound (round, never spiky)
        for (let j = 0; j < 9; j++) {
          const a = r() * Math.PI * 2, d = Math.sqrt(r()) * rad * 0.95, bx = x + Math.cos(a) * d, bz = z + Math.sin(a) * d, by = y0 + h * (1 - 0.5 * (d / rad) ** 2) + 0.025 + 0.05 * r();
          LV.add(new THREE.SphereGeometry(1, 7, 5), flowM, TRS(bx, by, bz, 0, 0, 0, [0.03, 0.05, 0.03]), fc[Math.floor(r() * 4)]);
        }
      }
    }
    LV.build(this.lav, true);
    this.lav.position.set(...LANE); this.root.add(this.lav);
    // ---------------- HEDGES alongside + round trees + the far tree line + hills ----------------
    const B = new Bat(), F = new Bat();
    const hedgeM = rimMat("bmLHedge", { map: repT(hedgeTex(), 1, 1), vertexColors: true, rim: 0.9, trans: 0.25, rimCol: "#ffb066", transCol: "#d8ff70" });
    const leafM = rimMat("bmLLeaf", { vertexColors: true, rim: 1.1, trans: 0.4, rimCol: "#ffb066", transCol: "#d8ff70" });
    const barkM = hm("bmLBark", { vertexColors: true }), vc = hm("bmLFar", { vertexColors: true });
    for (const side of [-1, 1]) for (let z = 6; z > -16; z -= 1.4) {
      const x = side * (2.9 + 0.25 * Math.sin(z * 0.4)) + 0.25 * Math.sin(z * 0.2);
      if (inWatermarkLane(W(x, 0.5, z), 0.8)) continue;
      // (QA B5) no hedge blocks inside the fog bank beside the signs (veiled white they read as a stone wall): the fog is soft puffs there
      if (side < 0 && z < 3.2) continue;
      B.rbox(hedgeM, 0.8, 0.8, 1.48, 0.24, TRS(x, laneH(x, z) + 0.36, z, 0.08 * side * Math.sin(z)), ["#5cae54", "#56a84e", "#62b25a"][Math.abs(Math.round(z)) % 3], 3);
    }
    const trees: [number, number, number][] = [[-3.6, -9.5, 1.2], [3.8, -13.5, 1.35], [-2.2, -21, 1.5], [5.5, -20, 1.4], [-6.5, -15, 1.6], [6.8, -6.5, 1.1]];
    trees.forEach(([x, z, s], i) => {
      const y0 = laneH(x, z);
      if (nearSun(x, z, s) || inWatermarkLane(W(x, y0 + 2.1 * s, z), s * 1.1)) return;
      B.add(new THREE.CylinderGeometry(0.1 * s, 0.16 * s, 1.6 * s, 8), barkM, TRS(x, y0 + 0.8 * s, z), "#7a5038");
      B.add(lump(s, s * 1.05, s, 760 + i, 0.12, 14, false), leafM, TRS(x, y0 + 2.1 * s, z), ["#4aa04e", "#58ac54", "#46a04c"][i % 3]);
    });
    const treeC = ["#5aa858", "#4e9a52", "#6ab460", "#62a864"];
    for (let i = 0; i < 110; i++) {
      const x = -80 + r() * 160, z = -32 - r() * 34;
      let s = 1.5 + r() * 1.9;
      if (nearSun(x, z, s)) s = Math.min(s, 1.0);
      F.add(lump(s * 1.2, s * 1.1, s, 140 + i, 0.1, 10, false), vc, TRS(x, laneH(x, z) + s * 0.85, z), treeC[i % 4]);
    }
    const hillC = ["#b8a0d4", "#a894cc", "#c0a8d8", "#9a8ac8"];
    for (let i = 0; i < 18; i++) {
      const a = -1.3 + (i / 17) * 2.6 + (r() - 0.5) * 0.08, d = 150 + r() * 60, x = Math.sin(a) * d, z = -Math.cos(a) * d;
      const ht = nearSun(x, z, 25) ? 4 + r() * 3 : 8 + r() * 10, w = 35 + r() * 35;
      F.add(lump(w, ht, w * 0.55, 190 + i, 0.08, 18, true), vc, TRS(x, -1, z, a), hillC[i % 4]);
    }
    B.build(g, true);
    F.build(g, false);
    // ---------------- GOLDEN CLOUDS (NOINK; off the sun) ----------------
    const cl: [number, number, number, number][] = [[-30, 12, 9, 12], [-8, 17, 8, 13], [40, 14, 9, 14], [-55, 9, 10, 15]];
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
    this.lav.position.set(LANE[0] + 0.006 * Math.sin(f * 0.07), LANE[1], LANE[2]);   // the lavender's gentle breeze (shot 2 only)
  }
}
