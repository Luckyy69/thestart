// OWNER: agent a (sets). THE PARK (local to PARK, sets_layout PARKD; shots 1, 2, 4 golden afternoon, 8 blue dusk). A storybook
// CITY PARK lit by the WORLD rig (bridge two-tone: the look's lit / shade colours + the world sun's shadow map), so the cast,
// the props and the set always agree and every look (park / peak / dusk) re-lights it at once. Started from floaters
// sets_hill.ts (the ground grid, tussocks, daisies, clouds), re-dressed:
//   NEAR (the POV's first 12 m, z +8 .. -8): the sandy PATH (|x| < PATH_HW, a cream EDGING-STONE kerb both sides, winding
//     gently beyond z -8), a CROSS PATH at z -5.6 (left to the pond JETTY, right past the CART PAD to the picnic lawn), rich
//     lawns with MOWN STRIPES + soft patches, tussocks, daisies, buttercups, clover, three TULIP BEDS (red / yellow / pink),
//     the DUCK POND (left: stone-edged, reeds + cattails, lily pads + pink lilies, a little wooden JETTY), the big round shade
//     TREE (back left), bushes.
//   MID (z -8 .. -40): clipped box HEDGES along the winding path, a PICNIC lawn (a checked blanket + a basket), the striped
//     BANDSTAND (back right), more shade trees + poplars, two far park lampposts (lit at dusk).
//   FAR: a low skyline of painted townhouses + a generic CLOCK TOWER (no numerals, no name), blue distant hills, painted golden
//     clouds (park / peak) or dusk clouds (dusk) low on the horizon, two KITES (right of centre: off the watermark corner).
// Dusk: the townhouse windows glow warm, the far lamps' heads light up, the pond turns deep blue.
// No text anywhere in the park. PARKD's camera space stays EMPTY; the props' spots (PARKD.cartPad, PARKD.benches, the
// lamppost) stay clear of dressing.
import * as THREE from "three";
import { mergeGeometries } from "three/examples/jsm/utils/BufferGeometryUtils.js";
import { PARK, SHOTS, smooth } from "./story";
import { PARKD } from "./sets_layout";
import { Bat, TRS, V3 } from "./sets_kit";
import { twoTone } from "../bridge/shade";
import { ctex, rng, grassHD, cloudHD, CLOUD_GOLD, water } from "../bridge/paint";
import { Batch, addVeg, house } from "../bridge/build";
import { NOINK } from "../bridge/ink";

// ---------------------------------------------------------------- noise + materials
const vh = (x: number, z: number) => { const s = Math.sin(x * 12.9898 + z * 78.233) * 43758.5453; return s - Math.floor(s); };
const vn = (x: number, z: number) => {
  const xi = Math.floor(x), zi = Math.floor(z), fx = x - xi, fz = z - zi, ux = fx * fx * (3 - 2 * fx), uz = fz * fz * (3 - 2 * fz);
  const a = vh(xi, zi), b = vh(xi + 1, zi), c = vh(xi, zi + 1), d = vh(xi + 1, zi + 1);
  return a + (b - a) * ux + (c - a) * uz + (a - b - c + d) * ux * uz;
};
const MC = new Map<string, THREE.MeshLambertMaterial>();
const hm = (key: string, o: THREE.MeshLambertMaterialParameters = {}) => {
  let m = MC.get(key);
  if (!m) { m = twoTone(new THREE.MeshLambertMaterial(o)); MC.set(key, m); }
  return m;
};
const rep2 = (t: THREE.Texture, x = 1, y = 1) => { const c = t.clone(); c.wrapS = c.wrapT = THREE.RepeatWrapping; c.repeat.set(x, y); c.needsUpdate = true; return c; };
const INK = "#1c1420";
const sandTex = () => ctex("nsParkSand", 512, 512, (g, r) => {
  g.fillStyle = "#e6c890"; g.fillRect(0, 0, 512, 512);
  for (let i = 0; i < 70; i++) { const x = r() * 512, y = r() * 512, s = 20 + 60 * r(); const gr = g.createRadialGradient(x, y, 0, x, y, s); gr.addColorStop(0, `rgba(${r() < 0.5 ? "196,150,96" : "250,226,180"},0.3)`); gr.addColorStop(1, "rgba(0,0,0,0)"); g.fillStyle = gr; g.fillRect(x - s, y - s, 2 * s, 2 * s); }
  for (let i = 0; i < 380; i++) { const x = r() * 512, y = r() * 512, s = 1.5 + 4 * r(); g.fillStyle = r() < 0.5 ? "#f6e6c4" : "#b89466"; g.beginPath(); g.ellipse(x, y, s, s * 0.7, r() * 3, 0, Math.PI * 2); g.fill(); }
});
const checkTex = () => ctex("nsParkCheck", 256, 256, (g) => {
  g.fillStyle = "#fbf2e2"; g.fillRect(0, 0, 256, 256);
  g.fillStyle = "rgba(214,58,64,0.72)"; for (let i = 0; i < 8; i += 2) { g.fillRect(i * 32, 0, 32, 256); g.fillRect(0, i * 32, 256, 32); }
  g.fillStyle = "rgba(160,30,40,0.5)"; for (let i = 0; i < 8; i += 2) for (let j = 0; j < 8; j += 2) g.fillRect(i * 32, j * 32, 32, 32);
  g.strokeStyle = INK; g.lineWidth = 6; g.strokeRect(3, 3, 250, 250);
});
const stripeTex = (a: string, b: string, n: number) => ctex("nsParkStripe" + a + b + n, 256, 64, (g) => {
  for (let i = 0; i < n; i++) { g.fillStyle = i % 2 ? b : a; g.fillRect((i * 256) / n, 0, 256 / n + 1, 64); }
});
const clockFaceTex = () => ctex("nsParkClock", 256, 256, (g) => {
  g.fillStyle = "#f7f1e1"; g.strokeStyle = INK; g.lineWidth = 14; g.beginPath(); g.arc(128, 128, 112, 0, 7); g.fill(); g.stroke();
  g.lineCap = "round";
  for (let i = 0; i < 12; i++) { const a = (i * Math.PI) / 6; g.lineWidth = i % 3 ? 7 : 12; g.beginPath(); g.moveTo(128 + 78 * Math.cos(a), 128 + 78 * Math.sin(a)); g.lineTo(128 + 98 * Math.cos(a), 128 + 98 * Math.sin(a)); g.stroke(); }
  g.lineWidth = 13; g.beginPath(); g.moveTo(128, 128); g.lineTo(80, 150); g.stroke();   // ~ten to five: late afternoon
  g.lineWidth = 9; g.beginPath(); g.moveTo(128, 128); g.lineTo(128, 48); g.stroke();
});
const winTex = () => ctex("nsParkWin", 64, 64, (g) => {
  const gr = g.createRadialGradient(32, 36, 2, 32, 32, 40); gr.addColorStop(0, "#fff2c0"); gr.addColorStop(0.6, "#ffc870"); gr.addColorStop(1, "#e88a40");
  g.fillStyle = gr; g.fillRect(0, 0, 64, 64); g.fillStyle = "rgba(90,40,20,0.8)"; g.fillRect(29, 0, 6, 64); g.fillRect(0, 26, 64, 5);
});
const kiteTex = (a: string, b: string) => ctex("nsKite" + a + b, 128, 128, (g) => {
  const dia = () => { g.beginPath(); g.moveTo(64, 4); g.lineTo(124, 64); g.lineTo(64, 124); g.lineTo(4, 64); g.closePath(); };
  g.fillStyle = a; dia(); g.fill();
  g.fillStyle = b; g.beginPath(); g.moveTo(64, 4); g.lineTo(124, 64); g.lineTo(64, 64); g.closePath(); g.fill(); g.beginPath(); g.moveTo(64, 124); g.lineTo(4, 64); g.lineTo(64, 64); g.closePath(); g.fill();
  g.strokeStyle = INK; g.lineWidth = 6; dia(); g.stroke();
  g.lineWidth = 3; g.beginPath(); g.moveTo(64, 4); g.lineTo(64, 124); g.moveTo(4, 64); g.lineTo(124, 64); g.stroke();
});

// ---------------------------------------------------------------- layout
const D = PARKD;
const PATH: [number, number][] = [[0, 30], [0, 8], [0, -6], [0.35, -11], [1.6, -17], [2.4, -23], [1.2, -30], [-1.4, -37], [-2.6, -45], [-2.0, -56]];
const pathCurve = new THREE.CatmullRomCurve3(PATH.map(([x, z]) => new THREE.Vector3(x, 0, z)), false, "centripetal");
const PATH_PTS = pathCurve.getSpacedPoints(400);
const pathD = (x: number, z: number) => { let d = 1e9; for (const p of PATH_PTS) { if (Math.abs(p.z - z) > d) continue; d = Math.min(d, Math.hypot(p.x - x, p.z - z)); } return d; };
const CROSS_Z = -5.6, CROSS_HW = 0.7, CROSS_X0 = -1.9, CROSS_X1 = 11;
const crossD = (x: number, z: number) => (x < CROSS_X0 - 0.3 || x > CROSS_X1 ? 1e9 : Math.abs(z - CROSS_Z));
const pond = D.pond, pondR = (a: number) => pond.r * (1 + 0.07 * Math.sin(3 * a + 0.6) + 0.05 * Math.sin(5 * a - 1.1));
/** distance-ish to the pond edge (negative inside) */
const pondD = (x: number, z: number) => { const dx = x - pond.c[0], dz = z - pond.c[2]; return Math.hypot(dx, dz) - pondR(Math.atan2(dz, dx)); };
const BEDS: { x: number; z: number; rx: number; rz: number; cols: string[] }[] = [
  { x: -2.55, z: 2.2, rx: 1.0, rz: 1.7, cols: ["#e8303a", "#ff5a4a", "#d42a40"] },
  { x: 2.75, z: 1.4, rx: 0.95, rz: 1.45, cols: ["#ffd23a", "#ffb81e", "#fff07a"] },
  { x: -2.35, z: -2.7, rx: 0.8, rz: 1.2, cols: ["#ff7ab0", "#f05a9a", "#ffffff"] },
];
const bedD = (x: number, z: number) => Math.min(...BEDS.map((b) => Math.hypot((x - b.x) / b.rx, (z - b.z) / b.rz) - 1));
const cp = D.cartPad, cartD = (x: number, z: number) => Math.hypot(x - cp[0], z - cp[2]) - cp[3];
const benchD = (x: number, z: number) => Math.min(...D.benches.map((b) => Math.hypot(x - b[0], z - b[2]) - 1.1));
/** metres to the nearest thing that must stay clear of dressing */
const clearD = (x: number, z: number) => Math.min(pathD(x, z) - D.pathHW - 0.3, crossD(x, z) - CROSS_HW - 0.25, Math.hypot(x - D.lamp[0], z - D.lamp[2]) - 0.6, cartD(x, z), benchD(x, z), Math.hypot(x, z) - 1.1);
const inCam = (x: number, z: number) => Math.abs(x) < D.camHW + 0.3 && z > D.camZ0 - 0.4 && z < D.camZ1 + 0.6;
const BANDSTAND = { x: 8.6, z: -27, r: 2.6 };
/** the ground beyond the park: a gentle rise the town sits on (z -70 .. -110: +6 m), then the far blue hills */
const groundLift = (x: number, z: number) => smooth((-z - 68) / 46) * (6 + 0.8 * Math.sin(x / 23)) + smooth((-z - 240) / 600) * (14 + 10 * Math.sin(x / 160 + 0.4) + 6 * Math.sin(x / 61 - 1.3));
const PICNIC = { x: 6.6, z: -12.5 };

export class ParkShell {
  root = new THREE.Group();
  private gold: THREE.Mesh[] = []; private duskC: THREE.Mesh[] = [];
  private winMesh?: THREE.Mesh; private lampMat: THREE.MeshBasicMaterial;
  private water!: THREE.MeshLambertMaterial; private kites: { g: THREE.Group; ph: number; base: THREE.Vector3 }[] = [];
  constructor() {
    const R = this.root, r = rng(2901);
    R.position.set(...PARK);
    // ================================================== THE GROUND (a tensor grid: fine near, coarse far; mown stripes + patches)
    {
      const xs: number[] = [];
      for (let x = -14; x <= 14 + 1e-6; x += 0.25) xs.push(x);
      { let x = 14, s = 0.25; while (x < 2600) { s = Math.min(220, s * 1.12); x += s; xs.push(x); xs.unshift(-x); } }
      const zs: number[] = [];
      { const a: number[] = []; let z = 16, s = 0.25; while (z < 400) { s = Math.min(40, s * 1.15); z += s; a.push(z); } zs.push(...a.reverse()); }
      for (let z = 16; z > -30; z -= 0.25) zs.push(z);
      { let z = -30, s = 0.25; while (z > -3400) { s = Math.min(260, s * 1.09); z -= s; zs.push(z); } }
      const nx = xs.length, nz = zs.length, pos = new Float32Array(nx * nz * 3), col = new Float32Array(nx * nz * 3), uv = new Float32Array(nx * nz * 2);
      const c = new THREE.Color(), far = new THREE.Color(0.8, 0.9, 0.95);
      for (let j = 0; j < nz; j++) for (let i = 0; i < nx; i++) {
        const x = xs[i], z = zs[j], k = j * nx + i;
        const hill = groundLift(x, z);
        pos.set([x, hill, z], k * 3); uv.set([x / 4, -z / 4], k * 2);
        const n = vn(x / 3.1, z / 3.1) * 0.6 + vn(x / 9, z / 11) * 0.4;
        c.setRGB(0.92 + 0.16 * n, 0.95 + 0.12 * n, 0.84 + 0.1 * n);
        // mown stripes (bands along z, 1.5 m wide) on the near lawns, fading out with distance
        const st = Math.sin((x / 1.5) * Math.PI) > 0 ? 1.06 : 0.93, nr = 1 - smooth((-z - 40) / 30);
        c.multiplyScalar(1 + (st - 1) * nr * smooth((Math.abs(x) - 1.6) / 0.6));
        c.lerp(far, smooth((-z - 90) / 700) * 0.5);
        col.set([c.r, c.g, c.b], k * 3);
      }
      const idx: number[] = [];
      for (let j = 0; j < nz - 1; j++) for (let i = 0; i < nx - 1; i++) { const a = j * nx + i, b = a + 1, d = a + nx, e = d + 1; idx.push(a, b, d, b, e, d); }
      const g = new THREE.BufferGeometry();
      g.setAttribute("position", new THREE.BufferAttribute(pos, 3)); g.setAttribute("color", new THREE.BufferAttribute(col, 3)); g.setAttribute("uv", new THREE.BufferAttribute(uv, 2));
      g.setIndex(idx); g.computeVertexNormals();
      const m = new THREE.Mesh(g, hm("nsGround", { map: rep2(grassHD()), vertexColors: true }));
      m.receiveShadow = true; m.castShadow = false; R.add(m);
    }
    const near = new Bat(), nearNC = new Bat(), vegNear = new Batch(), vegFar = new Batch();
    const plain = hm("nsPlainV", { vertexColors: true }), stoneM = hm("nsStoneV", { vertexColors: true });
    // ================================================== THE PATHS (sand ribbons + a cream edging-stone kerb)
    const sand = hm("nsSand", { map: rep2(sandTex()), vertexColors: true, side: THREE.DoubleSide, polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -2 });
    const ribbonOn = (pts: THREE.Vector2[], hw: number, y: number) => {
      const pos: number[] = [], uv: number[] = [], cl: number[] = [], idx: number[] = [];
      const across = [-1, -0.86, 0.86, 1];
      let L = 0;
      pts.forEach((p, i) => {
        const a = pts[Math.max(0, i - 1)], b = pts[Math.min(pts.length - 1, i + 1)], tx = b.x - a.x, tz = b.y - a.y, tl = Math.hypot(tx, tz) || 1;
        if (i) L += p.distanceTo(pts[i - 1]);
        for (const u0 of across) {
          const u = u0 * hw, x = p.x - (tz / tl) * u, z = p.y + (tx / tl) * u;
          pos.push(x, y, z); uv.push(u * 0.45, L * 0.45);
          const k = Math.abs(u0) > 0.9 ? 0.86 : 1; cl.push(k, k * 0.97, k * 0.93);
        }
      });
      for (let i = 0; i < pts.length - 1; i++) for (let j = 0; j < 3; j++) { const a = i * 4 + j, b = a + 1, d = a + 4, e = d + 1; idx.push(a, d, b, b, d, e); }
      const g = new THREE.BufferGeometry();
      g.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute("uv", new THREE.Float32BufferAttribute(uv, 2)); g.setAttribute("color", new THREE.Float32BufferAttribute(cl, 3));
      g.setIndex(idx); g.computeVertexNormals();
      const m = new THREE.Mesh(g, sand); m.receiveShadow = true; R.add(m);
    };
    const mainPts = pathCurve.getSpacedPoints(300).map((p) => new THREE.Vector2(p.x, p.z));
    ribbonOn(mainPts, D.pathHW, 0.006);
    const crossPts = Array.from({ length: 40 }, (_, i) => new THREE.Vector2(CROSS_X0 - 0.3 + ((CROSS_X1 - CROSS_X0 + 0.3) * i) / 39, CROSS_Z + 0.2 * Math.sin(i * 0.25)));
    ribbonOn(crossPts, CROSS_HW, 0.004);
    {
      // the cart pad: a round paved plaza with a stone ring (the props' cart stands on it)
      const pv = hm("nsPave", { map: rep2(sandTex(), 0.6, 0.6), vertexColors: true, polygonOffset: true, polygonOffsetFactor: -3, polygonOffsetUnits: -3 });
      near.add(new THREE.CircleGeometry(cp[3], 40), pv, TRS(cp[0], 0.008, cp[2], 0, -Math.PI / 2), "#f0dcb2");
      for (let i = 0; i < 44; i++) { const a = (i / 44) * Math.PI * 2; near.add(new THREE.BoxGeometry(0.2, 0.05, 0.12), stoneM, TRS(cp[0] + Math.cos(a) * cp[3], 0.02, cp[2] + Math.sin(a) * cp[3], -a + Math.PI / 2), i % 2 ? "#efe4cc" : "#e2d4b6"); }
    }
    // the kerb: rounded cream stones along both edges of both paths (low: <= 7 cm)
    const kerb = (pts: THREE.Vector2[], hw: number, skip: (x: number, z: number) => boolean) => {
      let acc = 0;
      for (let i = 1; i < pts.length; i++) {
        const a = pts[i - 1], b = pts[i], seg = a.distanceTo(b), tx = (b.x - a.x) / seg, tz = (b.y - a.y) / seg;
        acc += seg;
        while (acc > 0.34) {
          acc -= 0.34;
          const u = 1 - acc / seg, px = a.x + (b.x - a.x) * u, pz = a.y + (b.y - a.y) * u;
          for (const s of [-1, 1]) {
            const x = px - tz * (hw + 0.05) * s, z = pz + tx * (hw + 0.05) * s;
            if (skip(x, z)) continue;
            near.add(new THREE.SphereGeometry(1, 9, 6), stoneM, TRS(x, 0.012, z, Math.atan2(tx, tz) + (r() - 0.5) * 0.3, 0, 0, [0.06 + 0.015 * r(), 0.045 + 0.012 * r(), 0.12 + 0.025 * r()]), ["#f2e8d2", "#e8dcc0", "#fbf3e0", "#dccfb2"][Math.floor(r() * 4)]);
          }
        }
      }
    };
    kerb(mainPts.filter((p) => p.y < 24), D.pathHW, (x, z) => crossD(x, z) < CROSS_HW + 0.1 || Math.hypot(x - D.lamp[0], z - D.lamp[2]) < 0.25);
    kerb(crossPts, CROSS_HW, (x, z) => pathD(x, z) < D.pathHW + 0.15 || cartD(x, z) < 0.05 || x < CROSS_X0 + 0.1);
    // ================================================== THE DUCK POND (stone-edged, reeds, lily pads, a wooden jetty)
    const JZ = CROSS_Z - 0.2, JX0 = -1.6, JX1 = -3.7;
    {
      const N = 96, pts = Array.from({ length: N }, (_, i) => { const a = (i / N) * Math.PI * 2, rr = pondR(a); return new THREE.Vector2(Math.cos(a) * rr, Math.sin(a) * rr); });
      const wg = new THREE.ShapeGeometry(new THREE.Shape(pts), 8);
      wg.rotateX(Math.PI / 2); // shape (x, y) -> (x, 0, y)
      const wp = wg.getAttribute("position") as THREE.BufferAttribute, wuv = wg.getAttribute("uv") as THREE.BufferAttribute;
      for (let i = 0; i < wp.count; i++) wuv.setXY(i, wp.getX(i) / 2.2, wp.getZ(i) / 2.2);
      this.water = hm("nsPond", { map: rep2(water()), color: "#a8cce8", emissive: "#2a4466", side: THREE.DoubleSide, polygonOffset: true, polygonOffsetFactor: -4, polygonOffsetUnits: -4 });
      const wm = new THREE.Mesh(wg, this.water); wm.position.set(pond.c[0], 0.018, pond.c[2]); wm.receiveShadow = true; R.add(wm);
      // a muddy bank under the stones + the stones (flattened, ink-outlined pebbles)
      const rim = new THREE.RingGeometry(0.98, 1.06, N, 1); rim.rotateX(-Math.PI / 2);
      const rp = rim.getAttribute("position") as THREE.BufferAttribute;
      for (let i = 0; i < rp.count; i++) { const x = rp.getX(i), z = rp.getZ(i), a = Math.atan2(z, x), k = Math.hypot(x, z), rr = pondR(a) * (k > 1.02 ? 1 : 0.97) + (k > 1.02 ? 0.14 : 0); rp.setXYZ(i, Math.cos(a) * rr, 0, Math.sin(a) * rr); }
      near.add(rim, hm("nsMud", { vertexColors: true, polygonOffset: true, polygonOffsetFactor: -3, polygonOffsetUnits: -3 }), TRS(pond.c[0], 0.012, pond.c[2]), "#7a6a4a");
      for (let i = 0; i < 130; i++) {
        const a = (i / 130) * Math.PI * 2 + (r() - 0.5) * 0.03, rr = pondR(a) + 0.06 + 0.04 * r();
        const x = pond.c[0] + Math.cos(a) * rr, z = pond.c[2] + Math.sin(a) * rr;
        if (x > JX1 && Math.abs(z - JZ) < 0.6) continue; // the jetty's foot
        near.add(new THREE.SphereGeometry(1, 9, 6), stoneM, TRS(x, 0.01, z, r() * 3, 0, 0, [0.12 + 0.06 * r(), 0.06 + 0.03 * r(), 0.1 + 0.05 * r()]), ["#d8cdb8", "#c4b9a2", "#e4dac6", "#b8ad98"][Math.floor(r() * 4)]);
      }
      // lily pads (notched discs) + pink lilies
      const pad = hm("nsPadV", { vertexColors: true, side: THREE.DoubleSide, polygonOffset: true, polygonOffsetFactor: -6, polygonOffsetUnits: -6 }), petal = hm("nsPetalV", { vertexColors: true });
      for (let i = 0; i < 28; i++) {
        const a = r() * Math.PI * 2, d = Math.sqrt(r()) * (pond.r - 0.45), x = pond.c[0] + Math.cos(a) * d, z = pond.c[2] + Math.sin(a) * d, s = 0.14 + 0.12 * r();
        if (x > JX1 - 0.4 && Math.abs(z - JZ) < 0.75) continue;
        near.add(new THREE.CircleGeometry(s, 18, 0.35, Math.PI * 2 - 0.5), pad, TRS(x, 0.028, z, r() * 6, -Math.PI / 2), r() < 0.5 ? "#4aa040" : "#5cb44a");
        if (r() < 0.38) {
          for (let k = 0; k < 7; k++) { const b = (k / 7) * Math.PI * 2; near.add(new THREE.ConeGeometry(0.03, 0.08, 4), petal, TRS(x + Math.cos(b) * 0.03, 0.06, z + Math.sin(b) * 0.03, -b, 0.7 * Math.cos(b), 0.7 * Math.sin(b)), k % 2 ? "#ff9ac4" : "#ffc4dc"); }
          near.add(new THREE.SphereGeometry(0.022, 8, 6), petal, TRS(x, 0.07, z), "#ffd23a");
        }
      }
      // reeds + cattails round the far + left edges (low on the near side: the POV sees across the water)
      const leaf = hm("nsReedV", { vertexColors: true });
      for (let i = 0; i < 50; i++) {
        const a = Math.PI * (0.8 + 1.1 * r()), rr = pondR(a) + 0.1 * r(), x = pond.c[0] + Math.cos(a) * rr, z = pond.c[2] + Math.sin(a) * rr;
        const n = 6 + Math.floor(r() * 6), hgt = 0.5 + 0.6 * r();
        for (let k = 0; k < n; k++) {
          const b = r() * 6.28, lean = 0.08 + 0.22 * r(), h = hgt * (0.6 + 0.5 * r());
          const M = new THREE.Matrix4().makeTranslation(x + Math.cos(b) * 0.06, 0, z + Math.sin(b) * 0.06).multiply(new THREE.Matrix4().makeRotationAxis(V3(-Math.sin(b), 0, Math.cos(b)), lean)).multiply(new THREE.Matrix4().makeTranslation(0, h / 2, 0));
          near.add(new THREE.ConeGeometry(0.018, h, 4), leaf, M, ["#5a9a3a", "#6aaa44", "#4a8a34"][k % 3]);
        }
        if (r() < 0.55) { const h = hgt * 1.15; nearNC.add(new THREE.CylinderGeometry(0.006, 0.008, h, 4), leaf, TRS(x, h / 2, z), "#6a8a3a"); near.add(new THREE.CapsuleGeometry(0.028, 0.13, 3, 8), leaf, TRS(x, h + 0.02, z), "#7a4a2a"); }
      }
      // THE JETTY: a little plank deck on posts off the cross path's west end, out over the water
      const wood = hm("nsWoodV", { vertexColors: true });
      for (let i = 0; i < 11; i++) { const x = JX0 + ((JX1 - JX0) * (i + 0.5)) / 11; near.add(new THREE.BoxGeometry((JX0 - JX1) / 11 - 0.02, 0.04, 0.95), wood, TRS(x, 0.13, JZ, 0, 0, (r() - 0.5) * 0.02), i % 3 === 1 ? "#a8784a" : "#b8885a"); }
      for (const x of [JX0 - 0.1, (JX0 + JX1) / 2, JX1 + 0.08]) for (const s of [-1, 1]) near.add(new THREE.CylinderGeometry(0.05, 0.055, 0.3, 8), wood, TRS(x, 0.0, JZ + s * 0.44), "#7a5232");
      for (const s of [-1, 1]) near.add(new THREE.BoxGeometry(JX0 - JX1, 0.05, 0.06), wood, TRS((JX0 + JX1) / 2, 0.09, JZ + s * 0.45), "#8a6038");
      near.add(new THREE.CylinderGeometry(0.055, 0.06, 0.62, 8), wood, TRS(JX1 + 0.05, 0.31, JZ - 0.44), "#7a5232");   // a mooring post + a rope ring
      near.add(new THREE.TorusGeometry(0.065, 0.014, 6, 14), hm("nsRope", { color: "#d8c08a" }), TRS(JX1 + 0.05, 0.5, JZ - 0.44, 0, Math.PI / 2), "#ffffff");
    }
    // ================================================== TULIP BEDS (soil ovals with a stone edge, tulips + leaves)
    {
      const soil = hm("nsSoil", { vertexColors: true, polygonOffset: true, polygonOffsetFactor: -3, polygonOffsetUnits: -3 }), leaf = hm("nsTulLeafV", { vertexColors: true });
      const cupM = (c: string) => hm("nsTulip" + c, { color: c, emissive: new THREE.Color(c).multiplyScalar(0.22) });
      const cupGeo = new THREE.LatheGeometry([[0.001, 0], [0.026, 0.008], [0.042, 0.035], [0.045, 0.07], [0.036, 0.1], [0.02, 0.092], [0.001, 0.08]].map(([a, b]) => new THREE.Vector2(a, b)), 9);
      for (const b of BEDS) {
        near.add(new THREE.CircleGeometry(1, 40), soil, TRS(b.x, 0.01, b.z, 0, -Math.PI / 2, 0, [b.rx, b.rz, 1]), "#6a4a32");
        for (let i = 0; i < 40; i++) { const a = (i / 40) * Math.PI * 2; near.add(new THREE.BoxGeometry(0.16, 0.06, 0.08), stoneM, TRS(b.x + Math.cos(a) * (b.rx + 0.05), 0.02, b.z + Math.sin(a) * (b.rz + 0.05), -Math.atan2(Math.sin(a) * b.rx, Math.cos(a) * b.rz)), i % 2 ? "#f2e8d2" : "#e4d8be"); }
        const n = Math.round(b.rx * b.rz * 30);
        for (let i = 0; i < n; i++) {
          const a = r() * Math.PI * 2, d = Math.sqrt(r()) * 0.86, x = b.x + Math.cos(a) * d * b.rx, z = b.z + Math.sin(a) * d * b.rz, h = 0.28 + 0.12 * r();
          nearNC.add(new THREE.CylinderGeometry(0.008, 0.01, h, 4), leaf, TRS(x, h / 2, z, 0, (r() - 0.5) * 0.15), "#5a9a3a");
          for (let k = 0; k < 2; k++) near.add(new THREE.ConeGeometry(0.03, 0.2, 4), leaf, TRS(x, 0.1, z, r() * 6, 0.3 * (k ? 1 : -1)), "#4e9638");
          near.add(cupGeo, cupM(b.cols[Math.floor(r() * b.cols.length)]), TRS(x, h - 0.01, z, r() * 6, (r() - 0.5) * 0.2), "#ffffff");
        }
      }
    }
    // ================================================== LAWN DRESSING: tussocks, daisies, buttercups, clover (all low)
    {
      const leaf = hm("nsLeafV", { vertexColors: true }), petal = hm("nsPetalV", { vertexColors: true });
      const ok = (x: number, z: number) => clearD(x, z) > 0.05 && !inCam(x, z) && pondD(x, z) > 0.35 && bedD(x, z) > 0.15 && Math.hypot(x - PICNIC.x, z - PICNIC.z) > 1.5 && Math.hypot(x - BANDSTAND.x, z - BANDSTAND.z) > BANDSTAND.r + 0.4;
      const spot = (x0: number, x1: number, z0: number, z1: number) => { for (let k = 0; k < 30; k++) { const x = x0 + (x1 - x0) * r(), z = z0 + (z1 - z0) * r(); if (ok(x, z)) return [x, z] as [number, number]; } return null; };
      const GREENS = ["#5fa83e", "#6cb444", "#4e9a38", "#79bd4c"];
      for (let i = 0; i < 170; i++) {
        const s = spot(-10, 10, -22, 9); if (!s) continue;
        const [x, z] = s, h = 0.07 + 0.1 * r() * r(), w = 0.12 + 0.12 * r(), n = 6 + Math.floor(r() * 5), base = GREENS[Math.floor(r() * 4)];
        for (let k = 0; k < n; k++) {
          const a = (k / n) * Math.PI * 2 + r(), lean = 0.25 + 0.35 * r(), hh = h * (0.7 + 0.6 * r());
          const M = new THREE.Matrix4().makeTranslation(x + Math.cos(a) * w * 0.25, -0.01, z + Math.sin(a) * w * 0.25).multiply(new THREE.Matrix4().makeRotationAxis(V3(-Math.sin(a), 0, Math.cos(a)), lean)).multiply(new THREE.Matrix4().makeTranslation(0, hh / 2, 0));
          near.add(new THREE.ConeGeometry(w * 0.16, hh, 4), leaf, M, base);
        }
      }
      const daisy = (x: number, z: number, h: number, sc: number) => {
        nearNC.add(new THREE.CylinderGeometry(0.0035, 0.0045, h, 4), leaf, TRS(x, h / 2, z), "#5a9a38");
        const M = TRS(x, h, z, r() * 6.28, 0.35 + 0.3 * r(), 0, sc);
        near.add(new THREE.CylinderGeometry(0.034, 0.03, 0.006, 12), petal, M, r() < 0.15 ? "#ffd6e6" : "#fffdf6");
        near.add(new THREE.SphereGeometry(0.011, 8, 5), petal, M.clone().multiply(TRS(0, 0.006, 0, 0, 0, 0, [1, 0.6, 1])), "#ffcc2a");
      };
      const butter = (x: number, z: number, h: number) => {
        nearNC.add(new THREE.CylinderGeometry(0.003, 0.004, h, 4), leaf, TRS(x, h / 2, z), "#5a9a38");
        near.add(new THREE.SphereGeometry(0.019, 10, 6, 0, Math.PI * 2, Math.PI * 0.35, Math.PI * 0.65), petal, TRS(x, h + 0.012, z, 0, 0, 0, [1, 1.1, 1]), "#ffd21e");
      };
      for (let i = 0; i < 320; i++) { const s = spot(-9, 9, -18, 9); if (!s) continue; daisy(s[0], s[1], 0.05 + 0.07 * r(), 0.9 + 0.4 * r()); if (r() < 0.5) daisy(s[0] + 0.07, s[1] + 0.05, 0.04 + 0.05 * r(), 0.8 + 0.3 * r()); }
      for (let i = 0; i < 200; i++) { const s = spot(-9, 9, -18, 9); if (!s) continue; butter(s[0], s[1], 0.06 + 0.08 * r()); }
      for (let i = 0; i < 60; i++) {
        const s = spot(-9, 9, -16, 9); if (!s) continue;
        for (let k = 0; k < 8; k++) { const a = r() * 6.28, d = 0.08 * Math.sqrt(r()), px = s[0] + Math.cos(a) * d, pz = s[1] + Math.sin(a) * d, py = 0.02 + 0.025 * r(); for (let l = 0; l < 3; l++) { const b = (l / 3) * 6.28 + a; near.add(new THREE.CircleGeometry(0.013, 8), leaf, TRS(px + Math.cos(b) * 0.012, py, pz + Math.sin(b) * 0.012, 0, -Math.PI / 2 + 0.2), "#4f9a3c"); } }
      }
    }
    // ================================================== TREES, BUSHES, HEDGES
    {
      const [tx, , tz] = D.tree;
      addVeg(vegNear, "round", tx, -0.2, tz, 9.5, 9101, 0);                       // THE big round shade tree (back left)
      addVeg(vegNear, "fat", 6.6, -0.2, -18.5, 7.5, 9102, 0);                      // its partner (back right, behind the picnic lawn)
      addVeg(vegNear, "bush", -8.0, -0.05, -4.4, 1.5, 9103, 0);                    // bushes framing the pond
      addVeg(vegNear, "bush", -8.4, -0.05, -10.2, 1.9, 9104, 0);
      addVeg(vegNear, "bush", -4.6, -0.05, 5.0, 1.1, 9105, 0);
      addVeg(vegNear, "bush", 4.8, -0.05, 4.4, 1.2, 9106, 0);
      addVeg(vegNear, "bush", 9.5, -0.05, -8.0, 1.6, 9107, 0);
      addVeg(vegNear, "tall", -6.8, -0.2, -15.5, 8.5, 9108, 0);
      addVeg(vegNear, "round", -11, -0.2, -2.5, 8, 9109, 0);
      addVeg(vegNear, "round", 11.5, -0.2, 0.5, 8.5, 9110, 0);
      // clipped box hedges along the winding path (mid)
      for (let i = 0; i < 6; i++) {
        const u = 0.42 + i * 0.032, p = pathCurve.getPointAt(u), q = pathCurve.getPointAt(u + 0.004), tx2 = q.x - p.x, tz2 = q.z - p.z, tl = Math.hypot(tx2, tz2) || 1;
        for (const s of [-1, 1]) {
          const x = p.x - (tz2 / tl) * 2.1 * s, z = p.z + (tx2 / tl) * 2.1 * s;
          if (Math.hypot(x - BANDSTAND.x, z - BANDSTAND.z) < BANDSTAND.r + 2.2) continue;
          addVeg(vegNear, "hedge", x, 0, z, 0.75, 9200 + i * 2 + (s > 0 ? 1 : 0), 0);
        }
      }
      // the far tree belt round the park (behind the bandstand, in front of the town) + side rows
      for (let i = 0; i < 46; i++) {
        const x = -60 + 120 * (i / 45) + (r() - 0.5) * 3, z = -40 - 6 * r() - 4 * Math.sin(i * 0.7);
        addVeg(vegFar, r() < 0.25 ? "tall" : r() < 0.5 ? "fat" : "round", x, -0.2, z, 5.5 + 3 * r(), 9300 + i, 1);
      }
      for (let i = 0; i < 26; i++) { const s = i % 2 ? 1 : -1, x = s * (15 + 10 * r()), z = 4 - 34 * (i / 25); addVeg(vegFar, r() < 0.4 ? "tall" : "round", x, -0.2, z, 7 + 4 * r(), 9400 + i, 1); }
      vegNear.build(R, true); vegFar.build(R, false);
    }
    // ================================================== THE PICNIC LAWN (a checked blanket + a wicker basket + a plate)
    {
      near.add(new THREE.PlaneGeometry(1.8, 1.4), hm("nsCheck", { map: checkTex(), side: THREE.DoubleSide, polygonOffset: true, polygonOffsetFactor: -3, polygonOffsetUnits: -3 }), TRS(PICNIC.x, 0.012, PICNIC.z, 0.4, -Math.PI / 2), "#ffffff");
      const wick = hm("nsWicker", { vertexColors: true });
      near.add(new THREE.BoxGeometry(0.42, 0.26, 0.3), wick, TRS(PICNIC.x + 0.45, 0.13, PICNIC.z - 0.25, 0.4), "#c8924a");
      near.add(new THREE.TorusGeometry(0.15, 0.018, 6, 16, Math.PI), wick, TRS(PICNIC.x + 0.45, 0.26, PICNIC.z - 0.25, 0.4), "#a8743a");
      near.add(new THREE.CylinderGeometry(0.13, 0.11, 0.02, 18), plain, TRS(PICNIC.x - 0.3, 0.025, PICNIC.z + 0.2), "#fbf6ec");
      near.add(new THREE.SphereGeometry(0.06, 10, 8), plain, TRS(PICNIC.x - 0.3, 0.07, PICNIC.z + 0.2), "#e83a3a");
    }
    // ================================================== THE BANDSTAND (octagonal, cream columns, a red + white striped roof)
    {
      const { x, z, r: br } = BANDSTAND, cream = hm("nsCream", { vertexColors: true }), roofM = hm("nsBandRoof", { map: rep2(stripeTex("#e04a4a", "#fbf2e2", 16)), side: THREE.DoubleSide });
      near.add(new THREE.CylinderGeometry(br, br + 0.15, 0.6, 8), cream, TRS(x, 0.3, z, Math.PI / 8), "#e8dcc4");
      near.add(new THREE.CylinderGeometry(br + 0.05, br + 0.05, 0.08, 8), cream, TRS(x, 0.62, z, Math.PI / 8), "#fbf3e2");
      const at = (i: number) => { const a = (i / 8) * Math.PI * 2; return [x + Math.cos(a) * (br - 0.2), z + Math.sin(a) * (br - 0.2)]; };
      for (let i = 0; i < 8; i++) { const [px, pz] = at(i); near.add(new THREE.CylinderGeometry(0.09, 0.11, 2.6, 10), cream, TRS(px, 1.95, pz), "#fbf6ea"); }
      for (let i = 0; i < 8; i++) { const [ax, az] = at(i), [bx, bz] = at(i + 1); near.rod(cream, V3(ax, 1.25, az), V3(bx, 1.25, bz), 0.035, 6, "#fbf6ea"); }
      near.add(new THREE.CylinderGeometry(br + 0.2, br + 0.2, 0.22, 8), cream, TRS(x, 3.32, z, Math.PI / 8), "#2f7a52");
      near.add(new THREE.ConeGeometry(br + 0.45, 1.7, 8, 1, true), roofM, TRS(x, 4.28, z, Math.PI / 8), "#ffffff");
      near.add(new THREE.SphereGeometry(0.16, 12, 8), hm("nsGold", { color: "#f2c24a", emissive: "#3a2800" }), TRS(x, 5.25, z), "#ffffff");
    }
    // ================================================== FAR PARK LAMPPOSTS (along the winding path: their heads light at dusk)
    this.lampMat = new THREE.MeshBasicMaterial({ color: new THREE.Color(0.55, 0.52, 0.46), fog: false });
    {
      const iron = hm("nsIron", { vertexColors: true });
      for (const [lx, lz] of D.farLamps) {
        near.add(new THREE.CylinderGeometry(0.2, 0.24, 0.3, 10), iron, TRS(lx, 0.15, lz), "#2a4a3a");
        near.add(new THREE.CylinderGeometry(0.05, 0.07, 3.0, 10), iron, TRS(lx, 1.6, lz), "#2f5a44");
        near.add(new THREE.CylinderGeometry(0.17, 0.08, 0.12, 8), iron, TRS(lx, 3.12, lz), "#2a4a3a");
        near.add(new THREE.ConeGeometry(0.24, 0.2, 8), iron, TRS(lx, 3.64, lz), "#2a4a3a");
        const head = new THREE.Mesh(new THREE.CylinderGeometry(0.15, 0.11, 0.36, 8), this.lampMat); head.position.set(lx, 3.36, lz); R.add(head);
      }
    }
    // ================================================== THE TOWN (a low skyline of townhouses + a generic clock tower) + windows
    {
      const T = new Batch(), wins: THREE.Matrix4[] = [];
      for (let row = 0; row < 2; row++) for (let i = 0; i < 18; i++) {
        const w = 8 + 4 * r(), x = -84 + i * 10 + (r() - 0.5) * 2 + row * 5, z = -104 - row * 13 - 2 * r(), h = 7 + 5 * r() + row * 3, st = Math.floor(r() * 7);
        if (Math.abs(x - 24) < 7 || Math.abs(x) < 11) continue;   // the clock tower's square; nothing straight behind BEAN
        const gy = groundLift(x, z + 4.5) - 0.3;
        house(T, x, z, 0, w, 9, h, st, gy);
        const nw = Math.max(1, Math.floor(w / 2.2)), floors = Math.max(1, Math.floor(h / 2.8));
        for (let fl = 0; fl < floors; fl++) for (let k = 0; k < nw; k++) if (r() < 0.55 && !(fl === 0 && k === Math.floor(nw / 2))) wins.push(TRS(x - w / 2 + ((k + 0.5) * w) / nw, gy + fl * 2.8 + 1.55, z + 4.53));
      }
      const cx = 24, cz = -108, ty = groundLift(24, -106) - 0.3, st = hm("nsTower", { color: "#e4d4b8" }), trim = hm("nsTowerTrim", { color: "#fbf3e0" });
      T.add(new THREE.BoxGeometry(5, 22, 5).translate(0, 11, 0), st, TRS(cx, ty, cz));
      T.add(new THREE.BoxGeometry(5.6, 0.8, 5.6).translate(0, 22.2, 0), trim, TRS(cx, ty, cz));
      T.add(new THREE.BoxGeometry(4.2, 4, 4.2).translate(0, 24.6, 0), st, TRS(cx, ty, cz));
      T.add(new THREE.ConeGeometry(3.6, 7, 4).translate(0, 30, 0), hm("nsTowerRoof", { color: "#3f7a6a" }), TRS(cx, ty, cz, Math.PI / 4));
      T.add(new THREE.SphereGeometry(0.5, 10, 8).translate(0, 33.8, 0), hm("nsGold", { color: "#f2c24a", emissive: "#3a2800" }), TRS(cx, ty, cz));
      T.add(new THREE.CircleGeometry(1.7, 32), hm("nsClockFace", { map: clockFaceTex() }), TRS(cx, ty + 18.9, cz + 2.52));
      T.build(R, false);
      const wg = new THREE.PlaneGeometry(1.0, 1.25), wl = wins.map((M) => wg.clone().applyMatrix4(M));
      if (wl.length) {
        const wm = new THREE.Mesh(mergeGeometries(wl, false), new THREE.MeshBasicMaterial({ map: winTex(), color: new THREE.Color(1.4, 1.1, 0.7), fog: false }));
        wm.layers.set(NOINK); wm.frustumCulled = false; R.add(wm); this.winMesh = wm;
      }
    }
    // ================================================== KITES (right of centre: a diamond + a bow tail each; they bob)
    for (const [kx, ky, kz, s, a, b, ph] of [[9, 13, -44, 2.0, "#ff4a5a", "#ffd23a", 0], [20, 19, -64, 2.6, "#3a8ad8", "#fff4e0", 1.7]] as [number, number, number, number, string, string, number][]) {
      const g = new THREE.Group(); g.position.set(kx, ky, kz); R.add(g);
      const k = new THREE.Mesh(new THREE.PlaneGeometry(s, s * 1.2), new THREE.MeshBasicMaterial({ map: kiteTex(a, b), transparent: true, alphaTest: 0.5, side: THREE.DoubleSide, fog: false }));
      k.layers.set(NOINK); g.add(k);
      for (let i = 0; i < 5; i++) { const bow = new THREE.Mesh(new THREE.PlaneGeometry(0.18 * s, 0.09 * s), new THREE.MeshBasicMaterial({ color: i % 2 ? a : b, side: THREE.DoubleSide, fog: false })); bow.position.set(0.15 * s * Math.sin(i * 1.3), -s * 0.75 - i * 0.42 * s, 0); bow.layers.set(NOINK); g.add(bow); }
      this.kites.push({ g, ph, base: g.position.clone() });
    }
    near.build(R, true); nearNC.build(R, false);
    // ================================================== CLOUDS (painted billboards, NOINK): golden (park / peak) + dusk
    {
      const CLOUD_DUSK = { lit: "#ffb48a", mid: "#c08aa8", shade: "#6a6aa8" };
      const mk = (pal: typeof CLOUD_GOLD, list: THREE.Mesh[], seed: number, n: number, elMax: number) => {
        const rr = rng(seed);
        for (let i = 0; i < n; i++) {
          const az = -0.15 + (1.0 * (i + rr() * 0.8)) / n, d = 2300 + 500 * rr(), el = (1.8 + (elMax - 1.8) * rr() * rr()) * (Math.PI / 180), w = 380 + 380 * rr();
          const m = new THREE.Mesh(new THREE.PlaneGeometry(1, 0.5), new THREE.MeshBasicMaterial({ map: cloudHD(seed % 97 + i, pal), transparent: true, depthWrite: false, fog: false }));
          m.position.set(Math.sin(az) * d * Math.cos(el), d * Math.sin(el) + 0.12 * w, -Math.cos(az) * d * Math.cos(el)); m.rotation.y = -az; m.scale.set(rr() < 0.5 ? -w : w, w, 1);
          m.layers.set(NOINK); m.frustumCulled = false; m.renderOrder = 1; R.add(m); list.push(m);
        }
      };
      mk(CLOUD_GOLD, this.gold, 41, 8, 7);
      mk(CLOUD_DUSK, this.duskC, 57, 7, 5);
    }
    this.root.traverse((o) => { o.frustumCulled = false; });
  }
  update(id: number, t: number, _f: number) {
    const look = SHOTS[id - 1].look, dusk = look === "dusk";
    for (const m of this.gold) m.visible = !dusk;
    for (const m of this.duskC) m.visible = dusk;
    if (this.winMesh) this.winMesh.visible = dusk;
    if (dusk) this.lampMat.color.setRGB(2.4, 1.7, 0.85); else this.lampMat.color.setRGB(0.62, 0.6, 0.52);
    // the pond mirrors the sky: honey-blue in the afternoon, hot violet at the peak, deep blue at dusk
    const W = this.water;
    if (dusk) { W.color.set("#7a9ae0"); W.emissive.set("#1a2a5a"); } else if (look === "peak") { W.color.set("#c88ae0"); W.emissive.set("#4a1a5a"); } else { W.color.set("#a8cce8"); W.emissive.set("#2a4466"); }
    for (const k of this.kites) { k.g.visible = !dusk; k.g.position.set(k.base.x + 0.8 * Math.sin(t * 0.7 + k.ph), k.base.y + 0.5 * Math.sin(t * 1.1 + k.ph * 2), k.base.z); k.g.rotation.z = 0.12 * Math.sin(t * 0.9 + k.ph); }
  }
}
