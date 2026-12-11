// OWNER: agent a (sets). THE JUNGLE (local to JUNGLE; shot 3: look "jungle"). A lush cartoon jungle CLEARING that wraps the camera:
//   THE FLOOR: one forest-floor heightfield (leaf litter + moss carpets) out to 60 m, a little STREAM crossing behind the swing (z ~-4.6:
//     a shallow bed, mossy rocks, a soft blue water ribbon with sun glints), fern clumps, mushrooms, horsetails along the banks.
//   THE TREES: two big mossy framing trunks just outside the C3jungle frame (left (-3.0, -1.3), right (3.1, -1.9)) carrying THE BRANCH (a
//     thick mossy limb sagging between them THROUGH VINE_PIVOT: the swing vine's anchor, body draws the vine from the pivot) and THE MANGO
//     BRANCH (from the right trunk to just above MANGO_L, leafy, no fruit of its own: props hang the mango); mid trunks with buttress roots
//     behind the swing (x -1.65 z -5.2 / x 2.55 z -6.6 / ...), then rows of slimmer, hazier trunks fading into the warm jungle haze.
//   THE CANOPY: big round painted lobes overhead (y 5-11) wrapping the camera, with an OPEN GAP on the sun's line (JUNGLE sun bearing / el)
//     so the low sun glints between the trunks (THE visible source); nothing dark / busy in the WATERMARK CORNER (inWatermarkOf([3])).
//   UNDERSTOREY: tree ferns, elephant ears, cycads, a flowering shrub (pink cups), lianas hanging in the background (never in the swing
//     sweep, never in the corner).
// Keep clear: THE SWING SWEEP (x +-1.35, y 0..2.2 round z VINE_PIVOT -1.0..+0.6) and the camera corridor (x +-1.5, z > -1). Shot 3 is not
// in the loop (hard cuts both sides): idle sway runs on t.
import * as THREE from "three";
import { JUNGLE, SP_PAL } from "./story";
import { JUNGLED, inWatermarkOf } from "./sets_layout";
import { SUN_BEARING, SUN_EL } from "./looks";
import { cloudHD, CLOUD_GOLD, rng, ctex } from "../bridge/paint";
import { NOINK } from "../bridge/ink";
import * as K from "./sets_spjkit";

const { V, M, tf, merge, C, lerpC, clean, tube, tmat, vn } = K;
const H = JUNGLED, P = H.vinePivot, MG = H.mango;
const WJ = (x: number, y: number, z: number) => new THREE.Vector3(JUNGLE[0] + x, JUNGLE[1] + y, JUNGLE[2] + z);
/** the story camera's position (C3jungle, local): the sun-line + corridor tests */
const CAM = V(0, 1.9, 3.1);
const SB = THREE.MathUtils.degToRad(SUN_BEARING.jungle), SE = THREE.MathUtils.degToRad(SUN_EL.jungle);
const SUN_V = V(Math.cos(SB) * Math.cos(SE), Math.sin(SE), Math.sin(SB) * Math.cos(SE));
const STREAM_Z = -4.6;
/** the floor height (local) */
const groundY = (x: number, z: number) => {
  const quiet = K.sm((Math.hypot(x, (z + 1.2) * 1.3) - 2.6) / 3);
  let h = (0.25 * vn(x * 0.25 + 2, z * 0.25) + 0.08 * vn(x * 0.9, z * 0.9 + 4)) * quiet;
  h += 0.5 * K.sm((Math.abs(x) - 6) / 10) + 0.4 * K.sm((-z - 14) / 20);
  const sd = Math.abs(z - (STREAM_Z + 0.25 * Math.sin(x * 0.7))) ;
  h -= 0.16 * (1 - K.sm((sd - 0.35) / 0.5));
  return h;
};
const streamZ = (x: number) => STREAM_Z + 0.25 * Math.sin(x * 0.7);
/** keep-clear tests */
const inSweep = (x: number, y: number, z: number, r: number) => Math.abs(x) < 1.35 + r && y < 2.4 + r && z > P[2] - 1.0 - r && z < P[2] + 0.6 + r;
const inCorridor = (x: number, z: number, r: number) => Math.abs(x) < 1.5 + r && z > -1.0 - r;
const onSunLine = (c: THREE.Vector3, rad: number, marg = 5) => {
  const d = c.clone().sub(CAM), L = d.length();
  return Math.acos(THREE.MathUtils.clamp(d.dot(SUN_V) / L, -1, 1)) < Math.atan(rad / L) + THREE.MathUtils.degToRad(marg);
};
const inCorner = (c: THREE.Vector3, rad: number) => inWatermarkOf([3], WJ(c.x, c.y, c.z), rad);
/** a vertical column (trunk / stem) x, z, radius rad from y0 to y1: true when any part shows in the corner or on the sun line */
const columnBlocked = (x: number, z: number, rad: number, y0: number, y1: number) => {
  // (no trunk straight behind the swing: the vine + the ape read against open, hazy depth)
  if (Math.abs(x) - rad < 0.09 * (CAM.z - z)) return true;
  for (let y = y0; y <= y1; y += 0.75) if (inCorner(V(x, y, z), rad + 0.1) || onSunLine(V(x, y, z), rad, 2.5)) return true;
  return false;
};

export class JungleShell {
  root = new THREE.Group();
  private sway: { o: THREE.Object3D; ph: number; a: number; ax: "x" | "z" }[] = [];
  /** world points the lightfx uses: the sun gap (glow) */
  static SUN_GAP = new THREE.Vector3();
  constructor() {
    const R = this.root, r = rng(4242);
    R.position.set(...JUNGLE);
    const vc = (key: string, o: THREE.MeshLambertMaterialParameters = {}) => tmat("sj" + key, { vertexColors: true, ...o });
    const leafM = vc("Leaf", { side: THREE.DoubleSide }), plainM = vc("Plain"), mossM = vc("Moss", { map: K.mossTex() });
    const barkM = vc("Bark", { map: K.barkTex() }), lobeM = vc("Lobe", { map: K.lobeTex() });
    const L = new Map<THREE.Material, THREE.BufferGeometry[]>();
    const put = (g: THREE.BufferGeometry, m: THREE.Material) => { const l = L.get(m); if (l) l.push(g); else L.set(m, [g]); };
    // ================================================== THE FLOOR (forest-floor heightfield) + THE STREAM
    {
      const N = 180, S = 120, g = new THREE.PlaneGeometry(S, S, N, N); g.rotateX(-Math.PI / 2); g.translate(0, 0, -30);
      const p = g.getAttribute("position") as THREE.BufferAttribute, uv = g.getAttribute("uv") as THREE.BufferAttribute, col: number[] = [];
      for (let i = 0; i < p.count; i++) {
        const x = p.getX(i), z = p.getZ(i), y = groundY(x, z); p.setY(i, y); uv.setXY(i, x / 4, -z / 4);
        const n = 0.5 + 0.5 * vn(x * 0.3 + 7, z * 0.3), wet = 1 - K.sm((Math.abs(z - streamZ(x)) - 0.4) / 0.6);
        const c = lerpC("#ffffff", "#d8f0b0", n * 0.6).lerp(C("#a8c890"), wet * 0.5);
        col.push(c.r, c.g, c.b);
      }
      g.setAttribute("color", new THREE.Float32BufferAttribute(col, 3)); g.computeVertexNormals();
      const m = new THREE.Mesh(g, vc("Floor", { map: K.groundTex() })); m.receiveShadow = true; R.add(m);
      // the water: a ribbon along the stream bed (soft blue, painted ripples + sun glints, slightly emissive)
      const wt = ctex("sjWater", 512, 256, (c, rr) => {
        const gr = c.createLinearGradient(0, 0, 0, 256); gr.addColorStop(0, "#8ad8e8"); gr.addColorStop(0.5, "#5ab8d0"); gr.addColorStop(1, "#8ad8e8");
        c.fillStyle = gr; c.fillRect(0, 0, 512, 256);
        for (let i = 0; i < 90; i++) { const x = rr() * 512, y = 20 + rr() * 216, w = 20 + 60 * rr(); c.strokeStyle = rr() < 0.7 ? "rgba(255,255,240,0.65)" : "rgba(40,110,140,0.35)"; c.lineWidth = 2 + 3 * rr(); c.lineCap = "round"; c.beginPath(); c.moveTo(x, y); c.quadraticCurveTo(x + w / 2, y - 4, x + w, y); c.stroke(); }
      });
      const pts: number[] = [], uvs: number[] = [], idx: number[] = [];
      let k = 0;
      for (let x = -40; x <= 40; x += 0.25, k++) {
        const z = streamZ(x), w = 0.42 + 0.06 * Math.sin(x * 1.3);
        pts.push(x, -0.07, z - w, x, -0.07, z + w); uvs.push(x / 2, 0, x / 2, 1);
        if (k) { const a = (k - 1) * 2; idx.push(a, a + 1, a + 2, a + 1, a + 3, a + 2); }
      }
      const wg = new THREE.BufferGeometry(); wg.setAttribute("position", new THREE.Float32BufferAttribute(pts, 3)); wg.setAttribute("uv", new THREE.Float32BufferAttribute(uvs, 2)); wg.setIndex(idx); wg.computeVertexNormals();
      const wm = new THREE.Mesh(wg, tmat("sjWater", { map: wt, emissive: C("#2a5a6a"), color: C("#ffffff") })); wm.receiveShadow = true; R.add(wm);
      // mossy rocks + pebbles along both banks (off the sweep + corridor)
      for (let i = 0; i < 46; i++) {
        const x = -12 + 24 * r(), side = r() < 0.5 ? -1 : 1, z = streamZ(x) + side * (0.45 + 0.35 * r()), s = 0.12 + 0.32 * r() * r();
        if (inSweep(x, 0, z, s) || inCorridor(x, z, s)) continue;
        put(tf(K.rockGeo(s, 300 + i, r() < 0.7), M(x, groundY(x, z) - s * 0.15, z)), plainM);
      }
    }
    // ================================================== TRUNKS (framing pair + THE BRANCH + THE MANGO BRANCH; mid trunks; the hazy far rows)
    const trunk = (x: number, z: number, h: number, r0: number, seed: number, lean = 0.15) => {
      const rr = rng(seed), lx = (rr() - 0.5) * lean * h, lz = (rr() - 0.5) * lean * h * 0.5, base = groundY(x, z) - 0.1;
      const pts = [V(x, base - 0.3, z), V(x + lx * 0.2, base + h * 0.3, z + lz * 0.2), V(x + lx * 0.6, base + h * 0.65, z + lz * 0.6), V(x + lx, base + h, z + lz)];
      put(clean(tube(pts, (u) => r0 * (1 + 0.9 * Math.pow(Math.max(0, 0.12 - u) / 0.12, 2)) * (1 - 0.35 * u), 24, 14, 2, 0.12, seed)), barkM);
      // buttress roots: 5 flaring fins
      for (let k = 0; k < 5; k++) {
        const a = (k / 5) * Math.PI * 2 + rr() * 0.6, L0 = r0 * (2.0 + 1.2 * rr());
        const rp = [V(x + Math.cos(a) * r0 * 0.6, base + r0 * 1.6, z + Math.sin(a) * r0 * 0.6), V(x + Math.cos(a) * L0 * 0.6, base + r0 * 0.5, z + Math.sin(a) * L0 * 0.6), V(x + Math.cos(a) * L0, base - 0.05, z + Math.sin(a) * L0)];
        put(clean(tube(rp, (u) => r0 * 0.32 * (1 - 0.7 * u), 8, 8, 1, 0.1, seed + k)), barkM);
      }
      // a moss collar + a few moss patches climbing
      put(clean(new THREE.TorusGeometry(r0 * 1.12, r0 * 0.18, 8, 24).rotateX(Math.PI / 2).translate(x + lx * 0.25, base + h * 0.33, z + lz * 0.25), "#ffffff"), mossM);
      return pts;
    };
    // the framing pair (outside the C3jungle frame) + THE BRANCH sagging between them through the pivot
    const TL = trunk(-3.0, -1.3, 13, 0.55, 11, 0.05), TR = trunk(3.1, -1.9, 13, 0.6, 12, 0.05);
    void TL; void TR;
    {
      const pts = [V(-3.0, 5.4, -1.3), V(-1.6, 4.75, -1.45), V(0, P[1] + 0.2, P[2]), V(1.6, 4.7, -1.75), V(3.1, 5.2, -1.9)];
      put(clean(tube(pts, (u) => 0.22 + 0.1 * Math.abs(u - 0.5) * 2, 40, 12, 1.5, 0.1, 21)), barkM);
      // a moss cushion on top + hanging moss tufts (short, never down into the sweep)
      put(clean(tube(pts.map((p) => p.clone().add(V(0, 0.13, 0))), (u) => 0.12 + 0.04 * Math.sin(u * 30), 40, 8, 1, 0.25, 22)), mossM);
      for (let i = 0; i < 9; i++) {
        const u = 0.08 + 0.84 * (i / 8), x = -3 + 6.1 * u; if (Math.abs(x) < 0.3) continue;
        const y = 4.6 + 0.6 * Math.abs(u - 0.5) * 2 - 0.2, z = -1.3 - 0.6 * u, len = 0.25 + 0.35 * r();
        put(clean(tube([V(x, y, z), V(x + 0.03, y - len * 0.5, z + 0.02), V(x, y - len, z)], (q) => 0.05 * (1 - q * 0.8), 6, 5), "#8ab84a"), mossM);
      }
    }
    // THE MANGO BRANCH: from the right trunk to just above MANGO_L (leaves above + behind the mango, never in front of it)
    {
      const tip = V(MG[0] + 0.04, MG[1] + 0.2, MG[2]);
      const pts = [V(3.05, 2.9, -1.85), V(2.5, 2.65, -1.7), V(1.95, 2.35, -1.55), tip];
      put(clean(tube(pts, (u) => 0.11 * (1 - 0.6 * u), 20, 10, 1, 0.1, 31)), barkM);
      put(clean(tube([V(MG[0] + 0.02, MG[1] + 0.21, MG[2]), V(MG[0], MG[1] + 0.12, MG[2])], () => 0.012, 4, 5), "#6a5a2a"), plainM);   // the stalk
      const curve = new THREE.CatmullRomCurve3(pts);
      for (let k = 0; k < 10; k++) {
        const u = 0.15 + 0.85 * (k / 9), c = curve.getPointAt(Math.min(1, u)), side = k % 2 ? 1 : -1;
        const g = K.bigLeaf(0.42 + 0.14 * r(), 0.1, 0.6, "#2f7a34", "#6cb24a", "#b4dc78", new K.Soup()).geo();
        // each leaf points UP + BACK (away from the lens) and to one side: never in front of / below the mango
        g.applyMatrix4(M(c.x, c.y + 0.02, c.z - 0.03, Math.PI + side * (0.5 + 0.5 * r()), -0.5 - 0.4 * r(), side * 0.3));
        put(g, leafM);
      }
    }
    // mid trunks behind the swing (left-of-centre + right; the right one clear of the sun line) + the hazy far rows
    // (every trunk is tested along its whole height: no trunk crosses the watermark corner or the sun's line)
    for (const [x, z, h, rad, seed] of [[-2.4, -5.6, 14, 0.42, 13], [2.65, -6.8, 14, 0.46, 14], [-4.3, -4.2, 14, 0.5, 15], [5.0, -4.6, 14, 0.55, 16]]) {
      if (!columnBlocked(x, z, rad, 0, h)) trunk(x, z, h, rad, seed, 0.02);
    }
    for (let i = 0; i < 70; i++) {
      const z = -9 - 34 * r() * r(), x = (r() - 0.5) * (14 + (-z) * 1.4), rad = 0.22 + 0.3 * r(), h = 16;
      if (columnBlocked(x, z, rad, 0, h)) continue;
      trunk(x, z, h, rad, 100 + i, 0.02);
    }
    // ================================================== THE CANOPY (round painted lobes overhead; a gap on the sun line; the corner kept soft)
    {
      const lobe = (c: THREE.Vector3, s: number, seed: number) => {
        if (onSunLine(c, s, 4) || inCorner(c, s)) return;
        const g = new THREE.SphereGeometry(1, 22, 14); g.scale(s, s * 0.72, s); g.translate(c.x, c.y, c.z);
        const rr = rng(seed), tint = lerpC("#3e8a3e", "#6cb44a", rr());
        put(clean(g, (p) => tint.clone().lerp(C("#a8d860"), K.sm((p.y - c.y) / s + 0.3) * 0.5).multiplyScalar(0.9 + 0.2 * rr())), lobeM);
      };
      // over the clearing (high, wrapping the camera) + over the framing trunks + far canopy walls
      for (let i = 0; i < 140; i++) {
        const a = r() * Math.PI * 2, d = 2 + 26 * Math.sqrt(r()), x = Math.cos(a) * d, z = -3 + Math.sin(a) * d;
        const y = 6.5 + 2.5 * r() + d * 0.12, s = 1.6 + 1.6 * r();
        lobe(V(x, y, z), s, 500 + i);
      }
      for (const [x, z] of [[-3.0, -1.3], [3.1, -1.9], [-1.7, -5.4], [2.65, -6.8], [-4.3, -4.2], [5.0, -4.6]]) for (let k = 0; k < 5; k++) lobe(V(x + (r() - 0.5) * 3, 8 + 3 * r(), z + (r() - 0.5) * 3), 1.8 + r(), 700 + k + x * 10);
      // a low leafy wall behind the far clearing (fills the horizon under the canopy; fog softens it)
      for (let i = 0; i < 70; i++) { const x = (r() - 0.5) * 70, z = -16 - 14 * r(); lobe(V(x, 1.5 + 3 * r(), z), 2 + 2.5 * r(), 900 + i); }
    }
    // ================================================== UNDERSTOREY: tree ferns, elephant ears, cycads, ferns, shrubs, horsetails, mushrooms
    {
      const plant = (g: THREE.BufferGeometry, x: number, z: number, rad: number, h: number, yaw = 0, s = 1) => {
        if (inSweep(x, 0, z, rad) || inCorridor(x, z, rad) || inCorner(V(x, h, z), rad) || inCorner(V(x, h * 0.5, z), rad)) return;
        put(tf(g, M(x, groundY(x, z) - 0.03, z, yaw, 0, 0, s)), leafM);
      };
      plant(K.treeFern(41, 3.2), -2.3, -3.3, 2.4, 3.6); plant(K.treeFern(42, 3.8), 2.4, -4.0, 2.4, 4.2); plant(K.treeFern(43, 2.8), -0.6, -8.5, 2.3, 3.2);
      plant(K.treeFern(44, 3.4), 4.2, -9.5, 2.4, 3.8);
      plant(K.earPlant(51, 1.4, false), -1.9, -2.45, 0.9, 1.4, 0.4); plant(K.earPlant(52, 1.6, true), 1.95, -2.7, 0.9, 1.6, -0.6);
      plant(K.earPlant(53, 1.2, false), -2.6, -6.2, 0.8, 1.2, 1); plant(K.earPlant(54, 1.3, false), 3.4, -5.6, 0.8, 1.3, 2);
      plant(K.cycad(61, 1.5), -3.4, -3.0, 1, 1.5); plant(K.cycad(62, 1.3), 1.1, -6.6, 0.9, 1.3);
      plant(K.magnolia(71, 1.2), -1.1, -6.0, 0.6, 1.2); plant(K.magnolia(72, 1.0), 3.0, -3.0, 0.5, 1.0); plant(K.magnolia(73, 1.1), -3.2, -7.2, 0.6, 1.1);
      for (let i = 0; i < 70; i++) {
        const x = (r() - 0.5) * 16, z = 1.5 - 14 * r(), h = 0.5 + 0.6 * r();
        plant(K.fernPlant(800 + i, h, r() < 0.5 ? ["#2f6e30", "#9ed458"] : ["#3a7a2c", "#c4e070"]), x, z, h * 0.8, h, r() * 6);
      }
      for (let i = 0; i < 10; i++) { const x = (r() - 0.5) * 10, z = streamZ(x) + (r() < 0.5 ? -0.7 : 0.7); plant(K.horsetails(860 + i), x, z, 0.4, 1.5); }
      for (let i = 0; i < 8; i++) { const x = (r() - 0.5) * 8, z = -2.5 - 5 * r(); if (inSweep(x, 0, z, 0.3)) continue; put(tf(K.mushrooms(880 + i), M(x, groundY(x, z), z)), plainM); }
    }
    // ================================================== LIANAS hanging in the background (never in the sweep / corridor / corner)
    {
      const vine = (x: number, z: number, y0: number, y1: number, seed: number) => {
        const rr = rng(seed), loop = rr() < 0.5;
        const pts = loop ? [V(x - 0.6, y0, z), V(x - 0.3, y1, z + 0.1), V(x + 0.3, y1 + 0.05, z), V(x + 0.7, y0 + 0.2, z - 0.1)] : [V(x, y0, z), V(x + 0.1, (y0 + y1) / 2, z + 0.05), V(x - 0.05, y1, z)];
        const cv = new THREE.CatmullRomCurve3(pts);
        for (let q = 0; q <= 12; q++) { const p = cv.getPointAt(q / 12); if (inSweep(p.x, p.y, p.z, 0.3) || inCorner(p, 0.35) || onSunLine(p, 0.3, 2)) return; }
        const o = new THREE.Group(); o.position.set(x, y0, z);
        const g = clean(tube(pts.map((p) => p.clone().sub(V(x, y0, z))), () => 0.035, 24, 6), SP_PAL.vine);
        const parts = [g];
        for (let k = 0; k < 6; k++) { const q = new THREE.CatmullRomCurve3(pts).getPointAt((k + 0.5) / 6).sub(V(x, y0, z)); parts.push(clean(new THREE.SphereGeometry(0.07, 8, 6).scale(1.5, 0.5, 0.9).rotateZ(rr() * 3).translate(q.x + 0.05, q.y, q.z), "#4e9a3a")); }
        const m = new THREE.Mesh(merge(parts), leafM); m.castShadow = true; m.receiveShadow = true; o.add(m); R.add(o);
        this.sway.push({ o, ph: rr() * 6, a: 0.02 + 0.02 * rr(), ax: rr() < 0.5 ? "x" : "z" });
      };
      vine(-1.2, -3.6, 7.5, 2.8, 1); vine(0.9, -4.8, 7.8, 3.2, 2); vine(-2.6, -2.4, 7.2, 3.4, 3); vine(1.8, -3.2, 7.6, 3.0, 4); vine(-0.3, -7.5, 8.5, 3.6, 5);
      vine(3.4, -7.0, 8.5, 2.6, 6); vine(-3.6, -8.4, 8.5, 3.0, 7); vine(0.4, -11, 9, 3.4, 8);
    }
    for (const [m, l] of L) { const mesh = new THREE.Mesh(merge(l), m); mesh.castShadow = m !== lobeM; mesh.receiveShadow = true; mesh.frustumCulled = false; R.add(mesh); }
    // ================================================== the warm sky beyond: gold clouds low behind the canopy (NOINK, clear of the corner)
    {
      const SP: [number, number, number][] = [[262, 4, 520], [292, 5.5, 460], [250, 9, 380], [300, 11, 420]];
      SP.forEach(([bd, el, w], i) => {
        const b = THREE.MathUtils.degToRad(bd), e = THREE.MathUtils.degToRad(el), d = 2200;
        const p = new THREE.Vector3(JUNGLE[0] + Math.cos(b) * Math.cos(e) * d, Math.sin(e) * d, JUNGLE[2] + Math.sin(b) * Math.cos(e) * d);
        if (inWatermarkOf([3], p, w * 0.5)) return;
        const m = new THREE.Mesh(new THREE.PlaneGeometry(1, 0.5), new THREE.MeshBasicMaterial({ map: cloudHD(171 + i, CLOUD_GOLD), transparent: true, depthWrite: false, fog: false }));
        m.position.copy(p).sub(WJ(0, 0, 0)); m.lookAt(0, m.position.y, 0); m.scale.set(w, w, 1); m.layers.set(NOINK); m.renderOrder = 1; R.add(m);
      });
    }
    JungleShell.SUN_GAP.copy(WJ(CAM.x, CAM.y, CAM.z).addScaledVector(SUN_V, 14));
    this.root.traverse((o) => { o.frustumCulled = false; });
  }
  update(_id: number, t: number, _f: number) {
    for (const s of this.sway) { const v = s.a * Math.sin(t * 1.6 + s.ph); if (s.ax === "x") s.o.rotation.x = v; else s.o.rotation.z = v; }
  }
}
