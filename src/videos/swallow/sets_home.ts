// OWNER: agent a (sets). THE PICNIC (local to HOME, sets_layout HOMED; shots 1-2 "sun" (THE HOOK, TRY IT + both PAUSES), 7 "sun" (FOLLOW +
// THE LOOP: frame 1039 must flow into frame 0)). Technique: floaters' FINAL sets_hill.ts (world rig: two-tone + the world sun's shadow map,
// a tensor ground grid, merged Bat batches, the valley lattice) re-dressed as a meadow hilltop picnic:
//   NEAR (the crest, z > -1.7): painted grass (grassHD + soft vertex patches), tussocks, daisies, buttercups, clover, dandelion clocks,
//     LONG GRASS BLADES (instanced: they sway in the breeze, periods 260 / 80 / 40, and throw long low-sun shadows toward the lens), the
//     red-and-cream CHECKED BLANKET under BEAN, THE PICNIC TABLE screen-right (a blue gingham cloth with a hanging skirt, an apple + a
//     folded napkin; the JUG, the glass's rest spot + the squirrel's spot stay FREE for props / cast), the wicker BASKET screen-left behind
//     BEAN (lid half open, a baguette + a gingham napkin poking out), low bushes along the crest edge.
//   THE VALLEY (beyond -z, into the low sun): the crest rolls over to a patchwork of FIELDS (crop stripes, inked hedgerows, field trees), a
//     winding RIVER, a LAKE in the sun's line that glints gold, a little VILLAGE (red roofs, a generic spire, a WINDMILL turning: period
//     260), copses, rolling far hills, the blue MOUNTAINS; LOW golden painted CLOUDS (the sky above + the top-left stay clean), a far KITE
//     low over the valley RIGHT of centre (periods 520 / 260 / 104 / 52 / 26), two BUTTERFLIES over the grass (period 104, wings on 4-frame
//     steps).
// The low sun (looks SUN_BEARING sun) sits ahead-LEFT of the front cameras, just out of frame 0: long shadows rake toward the lens, the
// shade is blue (two-tone), the haze is lightfx HomeFx. Every motion is a pure function of (f mod 1040) with a period dividing 1040 (THE
// LOOP); both PAUSES stay calm (only the slow breeze). NO words, NO logos. HOMED's camera space keeps only <= 5 cm dressing.
import * as THREE from "three";
import { HOME, TOTAL, smooth } from "./story";
import { HOMED } from "./sets_layout";
import { Bat, TRS, V3 } from "./sets_kit";
import { hm, hp, rep2, vn } from "./sets_mat";
import { ctex, rng, grassHD, cloudHD, CLOUD_GOLD, stoneHD } from "../bridge/paint";
import { Batch, addVeg, house, VegKind } from "../bridge/build";
import { NOINK } from "../bridge/ink";

const INK = "#241726", TAU = Math.PI * 2;
/** a periodic phase: one cycle every `per` frames (per divides TOTAL: THE LOOP) */
const ph = (f: number, per: number) => (TAU * (((f % TOTAL) + TOTAL) % TOTAL)) / per;
// ---------------------------------------------------------------- the ground: a flat crest round the picnic, rolling over into the valley
const CREST_Z = -1.7, VALLEY_Y = -30;
export const hillY = (x: number, z: number) => {
  const base = 0.025 * Math.sin(x * 0.7) * Math.sin(z * 0.5);
  if (z >= CREST_Z) return base;
  const d = CREST_Z - z;
  return base - Math.min(-VALLEY_Y, (0.3 * d * d) / (5 + d));
};
const farLift = (x: number, z: number) => {
  const fl = smooth((-z - 120) / 60) * (0.9 * Math.sin(x / 41 + 0.3) * Math.sin(z / 57) + 0.5 * Math.sin(x / 23 - z / 31));
  const u = smooth((-z - 520) / 520);
  return fl + u * (30 + 20 * Math.sin(x / 190 + 0.7) + 12 * Math.sin(x / 71 - z / 130) + 7 * Math.sin(x / 37 + z / 53)) + u * u * 40;
};
export const groundY = (x: number, z: number) => hillY(x, z) + (z < -118 ? farLift(x, z) : 0);

// ---------------------------------------------------------------- keep-outs (the cast, the blanket, the table, the basket, the cameras)
const BL = { x: -0.12, z: 0.25, w: 1.7, d: 1.4 };
const T = HOMED.table, TW = 0.95, TD = 0.62;
const blanketD = (x: number, z: number) => Math.max(Math.abs(x - BL.x) - BL.w / 2, Math.abs(z - BL.z) - BL.d / 2, 0);
const tableD = (x: number, z: number) => Math.max(Math.abs(x - T[0]) - TW / 2, Math.abs(z - T[2]) - TD / 2, 0);
const clearD = (x: number, z: number) => Math.min(Math.hypot(x, z), blanketD(x, z), tableD(x, z), Math.hypot(x - HOMED.basket[0], z - HOMED.basket[2]));
const inCam = (x: number, z: number) => x > -1.45 && x < 1.85 && z > 0.2;
const GREENS = ["#5fa83e", "#6cb444", "#4e9a38", "#79bd4c"], GREENS2 = ["#6cb444", "#79bd4c", "#5fa83e", "#8ac858", "#4e9a38"];

// ---------------------------------------------------------------- the valley layout
const RIVER: [number, number][] = [[-260, -1500], [-160, -1100], [-60, -820], [-95, -600], [-40, -430], [40, -330], [20, -250], [-30, -190], [5, -145], [90, -122], [200, -118], [430, -126]];
const riverCurve = new THREE.CatmullRomCurve3(RIVER.map(([x, z]) => new THREE.Vector3(x, 0, z)));
const RIVER_PTS = riverCurve.getSpacedPoints(700);
const riverD = (x: number, z: number) => { let d = 1e9; for (const p of RIVER_PTS) d = Math.min(d, Math.hypot(p.x - x, p.z - z)); return d; };
/** THE LAKE: in the sun's line (bearing ~245 from the picnic) so it glints gold */
const LAKE = { x: -175, z: -380, rx: 75, rz: 40 };
const VILLAGE = { x: 70, z: -240, r: 60 };
const MILL = { x: 120, z: -205 };
const CROPS = ["#d8a840", "#5ea83c", "#4a9a36", "#c0843c", "#9a7ec8", "#7cbc48", "#9a6a42", "#e8b830", "#6cb048", "#58a040", "#3e8c34", "#86b84a"];

// ---------------------------------------------------------------- painted textures
const rowsTex = () => ctex("swRowsTex", 256, 256, (g, r) => {
  g.fillStyle = "#ffffff"; g.fillRect(0, 0, 256, 256);
  for (let i = 0; i < 8; i++) { g.fillStyle = `rgba(60,50,20,${0.1 + 0.05 * r()})`; g.fillRect(0, i * 32 + 18, 256, 9); }
});
/** the checked picnic blanket: red / cream gingham, soft fold shading, an inked hem */
const blanketTex = () => ctex("swBlanket", 1024, 1024, (g, r) => {
  g.fillStyle = "#fff4e4"; g.fillRect(0, 0, 1024, 1024);
  const n = 12, s = 1024 / n;
  for (let i = 0; i < n; i++) { g.fillStyle = "rgba(226,58,66,0.62)"; g.fillRect(i * s, 0, s / 2, 1024); g.fillRect(0, i * s, 1024, s / 2); }
  for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) { g.fillStyle = "rgba(186,30,44,0.55)"; g.fillRect(i * s, j * s, s / 2, s / 2); }
  for (let i = 0; i < 2600; i++) { g.fillStyle = `rgba(${r() < 0.5 ? "255,255,255" : "90,20,30"},${0.06 * r()})`; g.fillRect(r() * 1024, r() * 1024, 3, 3); }
  for (const k of [0.33, 0.66]) { const gr = g.createLinearGradient(k * 1024 - 30, 0, k * 1024 + 30, 0); gr.addColorStop(0, "rgba(0,0,0,0)"); gr.addColorStop(0.5, "rgba(80,20,40,0.12)"); gr.addColorStop(1, "rgba(0,0,0,0)"); g.fillStyle = gr; g.fillRect(k * 1024 - 30, 0, 60, 1024); }
  g.strokeStyle = INK; g.lineWidth = 10; g.strokeRect(5, 5, 1014, 1014);
});
/** the table's gingham cloth (blue / white) */
const clothTex = () => ctex("swCloth", 512, 512, (g) => {
  g.fillStyle = "#fbfbff"; g.fillRect(0, 0, 512, 512);
  const s = 512 / 10;
  for (let i = 0; i < 10; i++) { g.fillStyle = "rgba(70,120,220,0.5)"; g.fillRect(i * s, 0, s / 2, 512); g.fillRect(0, i * s, 512, s / 2); }
});
/** wicker weave */
const wickerTex = () => ctex("swWicker", 512, 256, (g, r) => {
  g.fillStyle = "#c8945a"; g.fillRect(0, 0, 512, 256);
  for (let y = 0; y < 256; y += 16) for (let x = 0; x < 512; x += 32) {
    const o = ((y / 16) % 2) * 16;
    g.fillStyle = r() < 0.5 ? "#d8a86a" : "#e0b478"; g.beginPath(); g.ellipse(x + o + 16, y + 8, 15, 6, 0, 0, TAU); g.fill();
    g.strokeStyle = "rgba(90,50,20,0.55)"; g.lineWidth = 2; g.stroke();
  }
  g.fillStyle = "rgba(90,50,20,0.5)"; for (let x = 0; x < 512; x += 32) g.fillRect(x, 0, 3, 256);
});
/** the kite: a four-colour diamond with its cross spars (no words) */
const kiteTex = () => ctex("swKite", 256, 384, (g) => {
  g.clearRect(0, 0, 256, 384);
  const D = () => { g.beginPath(); g.moveTo(128, 8); g.lineTo(248, 140); g.lineTo(128, 376); g.lineTo(8, 140); g.closePath(); };
  g.save(); D(); g.clip();
  g.fillStyle = "#ff4a5a"; g.fillRect(0, 0, 128, 140); g.fillStyle = "#ffd23a"; g.fillRect(128, 0, 128, 140);
  g.fillStyle = "#3a8ae8"; g.fillRect(0, 140, 128, 240); g.fillStyle = "#ff8a2a"; g.fillRect(128, 140, 128, 240);
  g.restore(); g.strokeStyle = INK; g.lineWidth = 10; D(); g.stroke();
  g.lineWidth = 6; g.beginPath(); g.moveTo(128, 8); g.lineTo(128, 376); g.moveTo(8, 140); g.lineTo(248, 140); g.stroke();
});
/** a butterfly: two drawings side by side (u 0..0.5 wings open, 0.5..1 wings up) */
const flyTex = () => ctex("swFly", 256, 128, (g) => {
  g.clearRect(0, 0, 256, 128);
  for (const [cx, k] of [[64, 1], [192, 0.35]] as [number, number][]) {
    for (const s of [-1, 1]) {
      g.fillStyle = "#ffb23a"; g.beginPath(); g.ellipse(cx + s * 26 * k, 48, 26 * k + 2, 30, s * 0.4, 0, TAU); g.fill(); g.strokeStyle = INK; g.lineWidth = 5; g.stroke();
      g.fillStyle = "#ff6aa8"; g.beginPath(); g.ellipse(cx + s * 18 * k, 84, 16 * k + 2, 18, -s * 0.3, 0, TAU); g.fill(); g.stroke();
    }
    g.fillStyle = INK; g.beginPath(); g.ellipse(cx, 64, 6, 30, 0, 0, TAU); g.fill();
  }
});

export class HomeShell {
  root = new THREE.Group();
  private blades!: THREE.InstancedMesh; private bladeBase: { x: number; y: number; z: number; yaw: number; h: number; lean: number; p: number }[] = [];
  private sails = new THREE.Group(); private kite = new THREE.Group(); private kiteTail!: THREE.Mesh;
  private flies: { m: THREE.Mesh; geo: THREE.PlaneGeometry; p: number; c: THREE.Vector3 }[] = [];
  private m4 = new THREE.Matrix4(); private q = new THREE.Quaternion(); private e = new THREE.Euler(); private v = new THREE.Vector3(); private one = new THREE.Vector3();
  constructor() {
    const R = this.root;
    R.position.set(...HOME);
    const r = rng(1040);
    const addM = (g: THREE.BufferGeometry, m: THREE.Material, cast = true) => { const ms = new THREE.Mesh(g, m); ms.castShadow = cast; ms.receiveShadow = true; R.add(ms); return ms; };
    // ================================================== THE GROUND (a tensor grid: fine on the crest, coarser away)
    {
      const xs: number[] = [];
      for (let x = -9; x <= 9 + 1e-6; x += 0.18) xs.push(x);
      { let x = 9, s = 0.18; while (x < 3200) { s = Math.min(260, s * 1.1); x += s; xs.push(x); xs.unshift(-x); } }
      const zs: number[] = [];
      for (let z = 30; z > 9; z -= 1.5) zs.push(z);
      for (let z = 9; z > -9; z -= 0.18) zs.push(z);
      for (let z = -9; z > -130; z -= 1.2) zs.push(z);
      { let z = -130, s = 1.2; while (z > -4200) { s = Math.min(300, s * 1.07); z -= s; zs.push(z); } }
      const nx = xs.length, nz = zs.length, pos = new Float32Array(nx * nz * 3), col = new Float32Array(nx * nz * 3), uv = new Float32Array(nx * nz * 2);
      const c = new THREE.Color(), blue = new THREE.Color(0.78, 0.9, 0.9);
      for (let j = 0; j < nz; j++) for (let i = 0; i < nx; i++) {
        const x = xs[i], z = zs[j], y = groundY(x, z), k = j * nx + i;
        pos.set([x, y, z], k * 3); uv.set([x / 4, -z / 4], k * 2);
        const n = vn(x / 3.1, z / 3.1) * 0.6 + vn(x / 11, z / 9) * 0.4, fr = smooth((-z - 60) / 900);
        c.setRGB(0.92 + 0.2 * n, 0.94 + 0.14 * n, 0.8 + 0.12 * n);
        if (z < -2) c.multiplyScalar(0.95);
        c.lerp(blue, fr * 0.5);
        col.set([c.r, c.g, c.b], k * 3);
      }
      const idx: number[] = [];
      for (let j = 0; j < nz - 1; j++) for (let i = 0; i < nx - 1; i++) { const a = j * nx + i, b = a + 1, d = a + nx, e = d + 1; idx.push(a, b, d, b, e, d); }
      const g = new THREE.BufferGeometry();
      g.setAttribute("position", new THREE.BufferAttribute(pos, 3)); g.setAttribute("color", new THREE.BufferAttribute(col, 3)); g.setAttribute("uv", new THREE.BufferAttribute(uv, 2));
      g.setIndex(idx); g.computeVertexNormals();
      addM(g, hm("swGround", { map: rep2(grassHD()), vertexColors: true }), false);
    }
    const near = new Bat(), nearNC = new Bat(), far = new Bat(), farB = new Batch();
    const plain = hm("swPlainV", { vertexColors: true }), gloss = hp("swGlossV", { vertexColors: true, shininess: 60, specular: "#fff0d8" });
    // ================================================== THE BLANKET (a soft rippled cloth, its corners lifting on the grass)
    {
      const g = new THREE.PlaneGeometry(BL.w, BL.d, 34, 28).rotateX(-Math.PI / 2), p = g.getAttribute("position") as THREE.BufferAttribute;
      for (let i = 0; i < p.count; i++) {
        const x = p.getX(i), z = p.getZ(i), ex = Math.abs(x) / (BL.w / 2), ez = Math.abs(z) / (BL.d / 2);
        const y = 0.008 + 0.01 * Math.sin(x * 9 + 1) * Math.sin(z * 7) + 0.6 * Math.max(0, ex - 0.85) * Math.max(0, ez - 0.7) + 0.03 * Math.max(0, Math.sin(x * 4.2 - z * 2.4) - 0.6);
        p.setXYZ(i, BL.x + x, groundY(BL.x + x, BL.z + z) + y, BL.z + z);
      }
      g.computeVertexNormals();
      addM(g, hm("swBlanketM", { map: blanketTex(), side: THREE.DoubleSide, polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -2 }), false);
    }
    // ================================================== THE PICNIC TABLE (wooden, a gingham cloth with a hanging skirt) + an apple + a napkin
    {
      const wood = "#b8844a", top = HOMED.tableY, x0 = T[0] - TW / 2, x1 = T[0] + TW / 2, z0 = T[2] - TD / 2, z1 = T[2] + TD / 2;
      for (const x of [x0 + 0.1, x1 - 0.1]) {
        for (const s of [-1, 1]) near.rod(plain, V3(x, 0, T[2] + s * 0.28), V3(x, top - 0.05, T[2] + s * 0.08), 0.025, 6, wood);
        near.box(plain, x - 0.025, top - 0.1, z0 + 0.05, x + 0.025, top - 0.05, z1 - 0.05, "#a8743e");
      }
      near.rod(plain, V3(x0 + 0.1, 0.28, T[2]), V3(x1 - 0.1, 0.28, T[2]), 0.02, 6, wood);
      near.box(plain, x0, top - 0.05, z0, x1, top - 0.012, z1, "#c8945a");
      const cm = hm("swClothM", { map: rep2(clothTex(), 1, 1), side: THREE.DoubleSide });
      addM(new THREE.PlaneGeometry(TW + 0.06, TD + 0.06).rotateX(-Math.PI / 2).translate(T[0], top + 0.002, T[2]), cm);
      const skirt = (ax: number, az: number, bx: number, bz: number) => {
        const L = Math.hypot(bx - ax, bz - az), n = Math.round(L / 0.03), pos: number[] = [], uv: number[] = [], idx: number[] = [];
        const nxv = (bz - az) / L, nzv = -(bx - ax) / L;
        for (let i = 0; i <= n; i++) {
          const u = i / n, x = ax + (bx - ax) * u, z = az + (bz - az) * u, fold = 0.012 * Math.sin(u * L * 38);
          for (const [h, k] of [[0, 0], [0.11, 1]] as [number, number][]) { pos.push(x + nxv * (0.004 + fold * k), top + 0.002 - h, z + nzv * (0.004 + fold * k)); uv.push(u * L * 1.6, 1 - h * 1.6); }
        }
        for (let i = 0; i < n; i++) { const a = i * 2; idx.push(a, a + 1, a + 2, a + 1, a + 3, a + 2); }
        const g = new THREE.BufferGeometry(); g.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute("uv", new THREE.Float32BufferAttribute(uv, 2)); g.setIndex(idx); g.computeVertexNormals();
        addM(g, cm);
      };
      const ex0 = x0 - 0.03, ex1 = x1 + 0.03, ez0 = z0 - 0.03, ez1 = z1 + 0.03;
      skirt(ex0, ez1, ex1, ez1); skirt(ex1, ez1, ex1, ez0); skirt(ex1, ez0, ex0, ez0); skirt(ex0, ez0, ex0, ez1);
      near.sph(gloss, TRS(1.2, top + 0.042, -0.02, 0, 0, 0, [0.045, 0.04, 0.045]), 16, "#e8303a");
      near.rod(plain, V3(1.2, top + 0.075, -0.02), V3(1.205, top + 0.1, -0.02), 0.004, 5, "#5a3a22");
      near.add(new THREE.CircleGeometry(0.018, 10), plain, TRS(1.215, top + 0.095, -0.02, 0, 0, -0.7, [1.6, 0.8, 1]), "#4e9a38");
      near.box(plain, 0.95, top + 0.004, -0.04, 1.1, top + 0.016, 0.04, "#ffd84a");
      near.box(plain, 0.95, top + 0.016, -0.04, 1.1, top + 0.02, 0.0, "#ffe27a");
    }
    // ================================================== THE BASKET (wicker, lid half open, a baguette + a napkin poking out)
    {
      const [bx, , bz] = HOMED.basket, w = 0.52, d = 0.34, h = 0.28, wk = hm("swWickerM", { map: rep2(wickerTex(), 2, 1) }), gy = groundY(bx, bz);
      const box = new THREE.BoxGeometry(w, h, d), bp = box.getAttribute("position") as THREE.BufferAttribute;
      for (let i = 0; i < bp.count; i++) if (bp.getY(i) > 0) { bp.setX(i, bp.getX(i) * 1.08); bp.setZ(i, bp.getZ(i) * 1.1); }
      box.computeVertexNormals();
      addM(box.translate(bx, gy + h / 2, bz), wk);
      near.box(plain, bx - w * 0.56, gy + h - 0.02, bz - d * 0.57, bx + w * 0.56, gy + h + 0.02, bz + d * 0.57, "#a8743e");
      addM(new THREE.BoxGeometry(w * 1.1, 0.03, d * 1.1).translate(0, 0, d * 0.55).applyMatrix4(TRS(bx, gy + h + 0.03, bz - d * 0.55, 0, -1.15, 0)), wk);
      near.torus(plain, 0.2, 0.014, TRS(bx, gy + h + 0.02, bz), "#8a5a32", Math.PI, 8);
      near.add(new THREE.CapsuleGeometry(0.035, 0.36, 6, 12), plain, TRS(bx + 0.12, gy + h + 0.1, bz + 0.04, 0.3, 0, -0.95), "#e0a050");
      near.add(new THREE.ConeGeometry(0.09, 0.14, 4), hm("swClothM2", { map: rep2(clothTex(), 0.4, 0.4) }), TRS(bx - 0.13, gy + h + 0.05, bz + 0.02, 0.6, 0, 0.3));
    }
    // ================================================== NEAR DRESSING: tussocks, daisies, buttercups, clover, dandelion clocks, bushes
    {
      const leaf = hm("swLeafV", { vertexColors: true }), petal = hm("swPetalV", { vertexColors: true });
      const ok = (x: number, z: number, clear: number) => clearD(x, z) > clear && !inCam(x, z);
      const spot = (clear: number, x0 = -8, x1 = 8, z0 = -7, z1 = 3.5) => { for (let k = 0; k < 40; k++) { const x = x0 + (x1 - x0) * r(), z = z0 + (z1 - z0) * r(); if (ok(x, z, clear)) return [x, z] as [number, number]; } return null; };
      for (let i = 0; i < 110; i++) {
        const s = spot(0.9); if (!s) continue;
        const [x, z] = s, h = 0.07 + 0.11 * r() * r(), w = 0.12 + 0.12 * r(), y = groundY(x, z), n = 7 + Math.floor(r() * 5), base = GREENS[Math.floor(r() * 4)];
        for (let k = 0; k < n; k++) {
          const a = (k / n) * TAU + r(), lean = 0.25 + 0.35 * r(), hh = h * (0.7 + 0.6 * r());
          const M = new THREE.Matrix4().makeTranslation(x + Math.cos(a) * w * 0.25, y - 0.01, z + Math.sin(a) * w * 0.25)
            .multiply(new THREE.Matrix4().makeRotationAxis(V3(-Math.sin(a), 0, Math.cos(a)), lean)).multiply(new THREE.Matrix4().makeTranslation(0, hh / 2, 0));
          near.add(new THREE.ConeGeometry(w * 0.16, hh, 4), leaf, M, base);
        }
      }
      const daisy = (x: number, z: number, h: number, sc: number) => {
        const y = groundY(x, z);
        nearNC.add(new THREE.CylinderGeometry(0.0035, 0.0045, h, 4), leaf, TRS(x, y + h / 2, z), "#5a9a38");
        const M = TRS(x, y + h, z, r() * 6.28, 0.35 + 0.3 * r(), 0, sc);
        near.add(new THREE.CylinderGeometry(0.034, 0.03, 0.006, 12), petal, M, r() < 0.15 ? "#ffd6e6" : "#fffdf6");
        near.add(new THREE.SphereGeometry(0.011, 8, 5), petal, M.clone().multiply(TRS(0, 0.006, 0, 0, 0, 0, [1, 0.6, 1])), "#ffcc2a");
      };
      const butter = (x: number, z: number, h: number) => {
        const y = groundY(x, z);
        nearNC.add(new THREE.CylinderGeometry(0.003, 0.004, h, 4), leaf, TRS(x, y + h / 2, z), "#5a9a38");
        near.add(new THREE.SphereGeometry(0.019, 10, 6, 0, TAU, Math.PI * 0.35, Math.PI * 0.65), petal, TRS(x, y + h + 0.012, z, 0, 0, 0, [1, 1.1, 1]), "#ffd21e");
      };
      const clock = (x: number, z: number, h: number) => {
        const y = groundY(x, z);
        nearNC.add(new THREE.CylinderGeometry(0.004, 0.005, h, 5), leaf, TRS(x, y + h / 2, z, 0, (r() - 0.5) * 0.12), "#6a9a40");
        near.add(new THREE.IcosahedronGeometry(0.042, 2), petal, TRS(x, y + h + 0.03, z), "#fbfbf6");
      };
      for (let i = 0; i < 260; i++) { const s = spot(0.8); if (!s) continue; daisy(s[0], s[1], 0.06 + 0.08 * r(), 0.9 + 0.4 * r()); if (r() < 0.5) daisy(s[0] + 0.07, s[1] + 0.05, 0.05 + 0.05 * r(), 0.8 + 0.3 * r()); }
      for (let i = 0; i < 220; i++) { const s = spot(0.8); if (!s) continue; butter(s[0], s[1], 0.08 + 0.1 * r()); if (r() < 0.5) butter(s[0] + 0.06, s[1] - 0.05, 0.06 + 0.08 * r()); }
      for (let i = 0; i < 18; i++) { const s = spot(1.6, -6, 6, -5, 1.5); if (s) clock(s[0], s[1], 0.22 + 0.1 * r()); }
      for (let i = 0; i < 160; i++) {
        const x = -2.4 + 5 * r(), z = -0.9 + 4.6 * r();
        if (blanketD(x, z) < 0.08 || Math.hypot(x, z) < 0.6 || tableD(x, z) < 0.08 || Math.hypot(x - HOMED.basket[0], z - HOMED.basket[2]) < 0.35) continue;
        const y = groundY(x, z);
        if (r() < 0.6) { near.add(new THREE.CylinderGeometry(0.022, 0.02, 0.005, 10), petal, TRS(x, y + 0.03, z, r() * 6, -0.2), "#fffdf6"); near.add(new THREE.SphereGeometry(0.008, 6, 4), petal, TRS(x, y + 0.034, z), "#ffcc2a"); }
        else for (let l = 0; l < 3; l++) { const b = (l / 3) * TAU; near.add(new THREE.CircleGeometry(0.012, 8), leaf, TRS(x + Math.cos(b) * 0.011, y + 0.018, z + Math.sin(b) * 0.011, 0, -Math.PI / 2 + 0.15), "#4f9a3c"); }
      }
      const N = new Batch();
      for (const [x, z, h, s] of [[-3.6, -2.4, 0.9, 1], [-6.2, -1.2, 1.1, 2], [3.4, -2.6, 0.8, 3], [6.4, -1.8, 1.0, 4], [-2.6, -3.4, 0.7, 5]]) addVeg(N, "bush", x, groundY(x, z) - 0.05, z, h, 9200 + s, 0);
      N.build(R, true);
    }
    // ================================================== LONG GRASS BLADES (instanced: they sway; never in the camera space)
    {
      const bg = new THREE.PlaneGeometry(0.045, 1, 1, 4).translate(0, 0.5, 0), bp = bg.getAttribute("position") as THREE.BufferAttribute;
      for (let i = 0; i < bp.count; i++) { const y = bp.getY(i); bp.setX(i, bp.getX(i) * (1 - y * 0.92)); bp.setZ(i, 0.12 * y * y); }
      const bn = bg.getAttribute("normal") as THREE.BufferAttribute;
      for (let i = 0; i < bn.count; i++) bn.setXYZ(i, 0, 1, 0);   // lit like the meadow (never a dark edge-on blade)
      const N = 520, cols = new Float32Array(N * 3), c = new THREE.Color();
      this.blades = new THREE.InstancedMesh(bg, hm("swBlade", { side: THREE.DoubleSide }), N);
      let k = 0;
      for (let tries = 0; tries < 20000 && k < N; tries++) {
        const x = -8 + 16 * r(), z = -5.5 + 9 * r();
        if (clearD(x, z) < 0.7 || inCam(x, z) || (z > -1.2 && Math.abs(x) < 2.6)) continue;
        this.bladeBase.push({ x, y: groundY(x, z) - 0.005, z, yaw: r() * TAU, h: 0.12 + 0.2 * r() * r(), lean: 0.1 + 0.25 * r(), p: r() * TAU });
        c.set(GREENS2[Math.floor(r() * GREENS2.length)]); cols.set([c.r, c.g, c.b], k * 3); k++;
      }
      this.blades.count = k; this.blades.instanceColor = new THREE.InstancedBufferAttribute(cols, 3);
      this.blades.castShadow = true; this.blades.receiveShadow = true; R.add(this.blades);
    }
    // ================================================== THE VALLEY: fields + hedgerows + field trees, the river, the lake, copses
    {
      const fields = hm("swFields", { map: rowsTex(), vertexColors: true, side: THREE.DoubleSide, polygonOffset: true, polygonOffsetFactor: -3, polygonOffsetUnits: -6 });
      const hedge = hm("swHedgeV", { vertexColors: true });
      const NXc = 22, NZc = 17, X0 = -330, X1 = 330, Z0 = -130, Z1 = -640;
      const lat: [number, number][][] = [];
      for (let j = 0; j <= NZc; j++) { lat.push([]); for (let i = 0; i <= NXc; i++) { const jt = i === 0 || i === NXc || j === 0 || j === NZc ? 0 : 0.32; lat[j].push([X0 + ((X1 - X0) * (i + (r() - 0.5) * jt)) / NXc, Z0 + ((Z1 - Z0) * (j + (r() - 0.5) * jt)) / NZc]); } }
      const pos: number[] = [], uv: number[] = [], cl: number[] = [], cc = new THREE.Color(), used: boolean[][] = [];
      const lakeD = (x: number, z: number) => Math.hypot((x - LAKE.x) / LAKE.rx, (z - LAKE.z) / LAKE.rz);
      for (let j = 0; j < NZc; j++) {
        used.push([]);
        for (let i = 0; i < NXc; i++) {
          const P = [lat[j][i], lat[j][i + 1], lat[j + 1][i + 1], lat[j + 1][i]];
          const cx = (P[0][0] + P[1][0] + P[2][0] + P[3][0]) / 4, cz = (P[0][1] + P[1][1] + P[2][1] + P[3][1]) / 4;
          const skip = riverD(cx, cz) < 22 || Math.hypot(cx - VILLAGE.x, cz - VILLAGE.z) < VILLAGE.r || lakeD(cx, cz) < 1.35 || r() < 0.08;
          used[j].push(!skip);
          if (skip) continue;
          cc.set(CROPS[Math.floor(r() * CROPS.length)]);
          const a = r() * Math.PI, ca = Math.cos(a), sa = Math.sin(a), sc = 1 / (5 + 6 * r()), S = 4;
          const at = (u: number, v: number): [number, number] => {
            const ax = P[0][0] + (P[1][0] - P[0][0]) * u, az = P[0][1] + (P[1][1] - P[0][1]) * u, bx = P[3][0] + (P[2][0] - P[3][0]) * u, bz = P[3][1] + (P[2][1] - P[3][1]) * u;
            return [ax + (bx - ax) * v, az + (bz - az) * v];
          };
          for (let q = 0; q < S; q++) for (let p = 0; p < S; p++) {
            const quad = [at(p / S, q / S), at((p + 1) / S, q / S), at((p + 1) / S, (q + 1) / S), at(p / S, (q + 1) / S)];
            for (const k of [0, 3, 1, 1, 3, 2]) { const [x, z] = quad[k]; pos.push(x, groundY(x, z) + 0.35, z); uv.push((x * ca + z * sa) * sc, (z * ca - x * sa) * sc * 0.25); const n = 0.92 + 0.12 * vn(x / 9, z / 9); cl.push(cc.r * n, cc.g * n, cc.b * n); }
          }
        }
      }
      const g = new THREE.BufferGeometry();
      g.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute("uv", new THREE.Float32BufferAttribute(uv, 2)); g.setAttribute("color", new THREE.Float32BufferAttribute(cl, 3));
      g.computeVertexNormals(); addM(g, fields, false);
      const hedgeSeg = (a: [number, number], b: [number, number]) => {
        const L = Math.hypot(b[0] - a[0], b[1] - a[1]), n = Math.max(1, Math.round(L / 9));
        for (let k = 0; k < n; k++) {
          if (r() < 0.12) continue;
          const u0 = k / n, u1 = (k + 1) / n, x0 = a[0] + (b[0] - a[0]) * u0, z0 = a[1] + (b[1] - a[1]) * u0, x1 = a[0] + (b[0] - a[0]) * u1, z1 = a[1] + (b[1] - a[1]) * u1;
          const mx = (x0 + x1) / 2, mz = (z0 + z1) / 2;
          if (lakeD(mx, mz) < 1.2) continue;
          far.add(new THREE.CylinderGeometry(1, 1, 1, 7, 1), hedge, new THREE.Matrix4().compose(V3(mx, groundY(mx, mz) + 0.2, mz), new THREE.Quaternion().setFromEuler(new THREE.Euler(0, Math.atan2(-(z1 - z0), x1 - x0), Math.PI / 2, "YXZ")), V3(2.0 + 0.9 * r(), Math.hypot(x1 - x0, z1 - z0) + 0.8, 1.1)), r() < 0.5 ? "#3f8a36" : "#4b9640");
        }
      };
      for (let j = 0; j <= NZc; j++) for (let i = 0; i <= NXc; i++) {
        const P = lat[j][i], cellUsed = (jj: number, ii: number) => jj >= 0 && ii >= 0 && jj < NZc && ii < NXc && used[jj][ii];
        if (i < NXc && (cellUsed(j - 1, i) || cellUsed(j, i)) && r() < 0.8) hedgeSeg(P, lat[j][i + 1]);
        if (j < NZc && (cellUsed(j, i - 1) || cellUsed(j, i)) && r() < 0.7) hedgeSeg(P, lat[j + 1][i]);
        if ((cellUsed(j, i) || cellUsed(j - 1, i - 1)) && r() < 0.45 && lakeD(P[0], P[1]) > 1.2) { const kinds: VegKind[] = ["round", "round", "tall", "fat"]; addVeg(farB, kinds[Math.floor(r() * 4)], P[0], groundY(P[0], P[1]) - 0.3, P[1], 7 + 5 * r(), 7000 + i * 31 + j, -P[1] > 300 ? 2 : 1); }
      }
      for (let i = 0; i < 150; i++) {
        const cx = -900 + 1800 * r(), cz = -650 - 1100 * r();
        if (Math.abs(cx) < 70 && r() < 0.6) continue;
        const n = 2 + Math.floor(r() * 5);
        for (let k = 0; k < n; k++) { const x = cx + (r() - 0.5) * 40, z = cz + (r() - 0.5) * 30; addVeg(farB, r() < 0.3 ? "cone" : "round", x, groundY(x, z) - 0.5, z, 10 + 8 * r(), 8000 + i * 7 + k, 2); }
      }
      for (let i = 0; i < 60; i++) {
        const p = RIVER_PTS[Math.floor(80 + r() * 560)], side = r() < 0.5 ? -1 : 1, x = p.x + side * (14 + 10 * r()), z = p.z + (r() - 0.5) * 10;
        if (Math.hypot(x - VILLAGE.x, z - VILLAGE.z) < VILLAGE.r * 0.8 || z > -124 || lakeD(x, z) < 1.2) continue;
        addVeg(farB, r() < 0.5 ? "tall" : "round", x, groundY(x, z) - 0.3, z, 8 + 6 * r(), 9000 + i, 1);
      }
      // the RIVER + THE LAKE: flat water, bright with the warm sky (emissive: they glint in the low sun's line)
      const water = hm("swWater", { color: "#8ab8e0", emissive: "#8a6a40", side: THREE.DoubleSide, polygonOffset: true, polygonOffsetFactor: -4, polygonOffsetUnits: -8 });
      {
        const pts = RIVER_PTS.map((p) => new THREE.Vector2(p.x, p.z)), pos2: number[] = [], idx: number[] = [];
        let L = 0;
        pts.forEach((p, i) => {
          const a = pts[Math.max(0, i - 1)], b = pts[Math.min(pts.length - 1, i + 1)], tx = b.x - a.x, tz = b.y - a.y, tl = Math.hypot(tx, tz) || 1;
          if (i) L += p.distanceTo(pts[i - 1]);
          const w = 8 + 5 * smooth((-p.y - 200) / 900) + 1.5 * Math.sin(L / 60);
          for (const u of [-w, w]) { const x = p.x - (tz / tl) * u, z = p.y + (tx / tl) * u; pos2.push(x, groundY(x, z) + 0.45, z); }
        });
        for (let i = 0; i < pts.length - 1; i++) { const a = i * 2; idx.push(a, a + 2, a + 1, a + 1, a + 2, a + 3); }
        const rg = new THREE.BufferGeometry(); rg.setAttribute("position", new THREE.Float32BufferAttribute(pos2, 3)); rg.setIndex(idx); rg.computeVertexNormals();
        addM(rg, water, false);
      }
      {
        const sh = new THREE.Shape(); for (let i = 0; i <= 48; i++) { const a = (i / 48) * TAU, k = 1 + 0.12 * Math.sin(a * 3 + 1) + 0.06 * Math.sin(a * 7); if (i) sh.lineTo(LAKE.x + Math.cos(a) * LAKE.rx * k, -(LAKE.z + Math.sin(a) * LAKE.rz * k)); else sh.moveTo(LAKE.x + Math.cos(a) * LAKE.rx * k, -(LAKE.z + Math.sin(a) * LAKE.rz * k)); }
        const lg = new THREE.ShapeGeometry(sh, 4).rotateX(-Math.PI / 2), lp = lg.getAttribute("position") as THREE.BufferAttribute, ly = groundY(LAKE.x, LAKE.z) + 0.5;
        for (let i = 0; i < lp.count; i++) lp.setY(i, ly);
        addM(lg, hm("swLake", { color: "#9ac0e8", emissive: "#c89050", side: THREE.DoubleSide, polygonOffset: true, polygonOffsetFactor: -4, polygonOffsetUnits: -8 }), false);
        for (let i = 0; i < 26; i++) { const a = r() * TAU, x = LAKE.x + Math.cos(a) * LAKE.rx * 1.18, z = LAKE.z + Math.sin(a) * LAKE.rz * 1.25; addVeg(farB, r() < 0.5 ? "tall" : "round", x, groundY(x, z) - 0.3, z, 7 + 5 * r(), 9600 + i, 1); }
      }
    }
    // ================================================== THE VILLAGE (red roofs, a generic spire) + THE WINDMILL (sails turn: period 260)
    {
      const Vb = new Batch(), spots: [number, number][] = [];
      for (let i = 0; i < 34; i++) {
        const a = r() * TAU, d = Math.sqrt(r()) * VILLAGE.r * 0.85, x = VILLAGE.x + Math.cos(a) * d * 1.3, z = VILLAGE.z + Math.sin(a) * d * 0.8;
        if (spots.some((s) => Math.hypot(s[0] - x, s[1] - z) < 16) || riverD(x, z) < 16 || Math.hypot(x - MILL.x, z - MILL.z) < 14) continue;
        spots.push([x, z]); house(Vb, x, z, (r() - 0.5) * 0.9, 10 + 4 * r(), 10, 8 + 4 * r(), [0, 1, 3, 4, 6, 0, 1][Math.floor(r() * 7)], groundY(x, z) - 0.4);
      }
      const cx = VILLAGE.x - 18, cz = VILLAGE.z - 12, cy = groundY(cx, cz) - 0.4;
      const st = stoneHD("swChurchHD").clone(); st.repeat.set(1.5, 4); st.needsUpdate = true;
      Vb.add(new THREE.BoxGeometry(8, 26, 8).translate(0, 13, 0), hm("swChurchStone", { map: st }), TRS(cx, cy, cz, 0.1));
      Vb.add(new THREE.ConeGeometry(6, 18, 4, 1).translate(0, 35, 0), hm("swSpire", { color: "#c4503e" }), TRS(cx, cy, cz, 0.1 + Math.PI / 4));
      Vb.build(R, false);
      const my = groundY(MILL.x, MILL.z) - 0.3;
      far.add(new THREE.CylinderGeometry(3.2, 5.2, 16, 12), plain, TRS(MILL.x, my + 8, MILL.z), "#f4ecdc");
      far.add(new THREE.ConeGeometry(4.2, 5, 12), plain, TRS(MILL.x, my + 18.4, MILL.z), "#c4503e");
      // the sail hub faces the picnic
      this.sails.position.set(MILL.x - 1.5, my + 16.5, MILL.z + 4.4); this.sails.lookAt(0, my + 16.5, 0);
      const sm = hm("swSail", { color: "#fff6e8", side: THREE.DoubleSide }), spm = hm("swSpar", { color: "#8a5a32" });
      for (let k = 0; k < 4; k++) {
        const arm = new THREE.Group(); arm.rotation.z = (k * TAU) / 4; this.sails.add(arm);
        arm.add(new THREE.Mesh(new THREE.BoxGeometry(0.5, 11, 0.4).translate(0, 5.5, 0), spm));
        arm.add(new THREE.Mesh(new THREE.PlaneGeometry(2.6, 8.4).translate(1.6, 6.4, 0.1), sm));
      }
      this.sails.add(new THREE.Mesh(new THREE.SphereGeometry(0.9, 10, 8), hm("swHub", { color: "#5a3a22" })));
      R.add(this.sails);
    }
    // ================================================== FAR: the blue MOUNTAINS (a ring of peaks behind the far hills)
    {
      const NA = 220, NR = 7, pos: number[] = [], cl: number[] = [], idx: number[] = [];
      const peak = (a: number) => 240 + 210 * Math.abs(Math.sin(a * 3.1 + 0.4)) + 140 * Math.abs(Math.sin(a * 7.3 + 1.1)) + 70 * Math.sin(a * 17 + 2) + 30 * Math.sin(a * 41);
      for (let i = 0; i <= NA; i++) {
        const a = -Math.PI * 0.62 + (Math.PI * 1.24 * i) / NA, hp2 = peak(a);
        for (let k = 0; k <= NR; k++) {
          const u = k / NR, rad = 2600 + 1500 * u + 260 * Math.sin(a * 5 + 1), prof = Math.sin(Math.PI * Math.min(1, u * 1.25)) ** 0.9;
          const x = Math.sin(a) * rad, z = -Math.cos(a) * rad, y = -40 + hp2 * prof * (0.85 + 0.15 * Math.sin(a * 23 + u * 9));
          pos.push(x, y, z);
          const snow = smooth((y - 320) / 70), c = new THREE.Color("#8a8fc4").lerp(new THREE.Color("#a0a6d6"), 0.5 + 0.5 * Math.sin(a * 13)).lerp(new THREE.Color("#fff0f0"), snow);
          cl.push(c.r, c.g, c.b);
        }
      }
      for (let i = 0; i < NA; i++) for (let k = 0; k < NR; k++) { const a = i * (NR + 1) + k, b = a + 1, c = a + NR + 1, d = c + 1; idx.push(a, c, b, b, c, d); }
      const g = new THREE.BufferGeometry(); g.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute("color", new THREE.Float32BufferAttribute(cl, 3)); g.setIndex(idx); g.computeVertexNormals();
      addM(g, hm("swMount", { vertexColors: true, side: THREE.DoubleSide }), false).receiveShadow = false;
    }
    near.build(R, true); nearNC.build(R, false); far.build(R, false); farB.build(R, false);
    // ================================================== CLOUDS (golden painted billboards, NOINK): LOW on the horizon, none high-left
    {
      const rr = rng(77);
      // [world bearing deg (atan2(z, x)), elevation deg, width m]: left of the view axis (bearing < 262) they stay very low (watermark corner)
      const SPOTS: [number, number, number][] = [[226, 1.8, 420], [238, 1.6, 360], [251, 0.9, 300], [263, 1.1, 280], [276, 1.4, 300], [290, 3.2, 420], [302, 6.5, 360], [314, 3.0, 460], [214, 3.0, 400], [328, 5.5, 380]];
      SPOTS.forEach(([b, e, w], i) => {
        const d = 2300 + 300 * rr(), br = (b * Math.PI) / 180, el = (e * Math.PI) / 180;
        const m = new THREE.Mesh(new THREE.PlaneGeometry(1, 0.5), new THREE.MeshBasicMaterial({ map: cloudHD(41 + i, CLOUD_GOLD), transparent: true, depthWrite: false, fog: false }));
        m.position.set(Math.cos(br) * d * Math.cos(el), d * Math.sin(el), Math.sin(br) * d * Math.cos(el)); m.rotation.y = Math.atan2(-m.position.x, -m.position.z); m.scale.set(rr() < 0.5 ? -w : w, w, 1);
        m.layers.set(NOINK); m.frustumCulled = false; m.renderOrder = 1; R.add(m);
      });
    }
    // ================================================== THE KITE (far, low over the valley RIGHT of centre: never top-left) + its tail
    {
      const km = new THREE.Mesh(new THREE.PlaneGeometry(1.6, 2.4), new THREE.MeshBasicMaterial({ map: kiteTex(), transparent: true, alphaTest: 0.4, side: THREE.DoubleSide, fog: false }));
      km.layers.set(NOINK); this.kite.add(km);
      this.kiteTail = new THREE.Mesh(new THREE.PlaneGeometry(0.18, 4.0, 1, 12).translate(0, -3.2, 0), new THREE.MeshBasicMaterial({ color: "#ff4a6a", side: THREE.DoubleSide, fog: false }));
      this.kiteTail.layers.set(NOINK); this.kite.add(this.kiteTail);
      R.add(this.kite);
    }
    // ================================================== BUTTERFLIES (two, over the grass beyond the table / the basket: clear of faces)
    {
      const bm = new THREE.MeshBasicMaterial({ map: flyTex(), transparent: true, alphaTest: 0.4, side: THREE.DoubleSide, fog: false });
      for (const [p, c] of [[0, V3(1.0, 0.95, -1.9)], [0.43, V3(-0.62, 0.72, -1.6)]] as [number, THREE.Vector3][]) {
        const geo = new THREE.PlaneGeometry(0.11, 0.055), m = new THREE.Mesh(geo, bm); m.layers.set(NOINK); m.renderOrder = 2; R.add(m);
        this.flies.push({ m, geo, p, c });
      }
    }
    this.root.traverse((o) => { o.frustumCulled = false; });
    this.one.set(1, 1, 1);
  }
  update(_id: number, _t: number, f: number) {
    // every motion below is periodic with a period dividing 1040 (THE LOOP: 1039 + 1 == 0)
    // the breeze: a slow gust envelope (period 260) x a sway (period 80) + a flutter (period 40), travelling across the meadow
    const B = this.bladeBase;
    for (let i = 0; i < B.length; i++) {
      const b = B[i], gust = 0.55 + 0.45 * Math.sin(ph(f, 260) - b.x * 0.3);
      const sway = b.lean + 0.16 * gust * Math.sin(ph(f, 80) + b.p - b.x * 0.5) + 0.05 * Math.sin(ph(f, 40) + b.p * 1.7);
      this.e.set(sway, b.yaw, 0, "YXZ"); this.q.setFromEuler(this.e);
      this.m4.compose(this.v.set(b.x, b.y, b.z), this.q, this.one.set(1, b.h, 1)); this.blades.setMatrixAt(i, this.m4);
    }
    this.blades.instanceMatrix.needsUpdate = true;
    this.sails.children.forEach((c, k) => { if (k < 4) c.rotation.z = (k * TAU) / 4 + ph(f, 260); });
    // the kite: far right of centre, low (bearing ~292, el ~4 deg), bobbing + swaying, its tail waving
    const kd = 340, kb = (292 * Math.PI) / 180, ke = ((4.2 + 0.5 * Math.sin(ph(f, 260))) * Math.PI) / 180;
    this.kite.position.set(Math.cos(kb) * kd + 6 * Math.sin(ph(f, 520)), kd * Math.sin(ke) + 2 * Math.sin(ph(f, 52)), Math.sin(kb) * kd);
    this.kite.scale.setScalar(4.2); this.kite.lookAt(0, this.kite.position.y, 0); this.kite.rotateZ(0.25 * Math.sin(ph(f, 104)));
    const tp = this.kiteTail.geometry.getAttribute("position") as THREE.BufferAttribute;
    for (let i = 0; i < tp.count; i++) { const u = (-tp.getY(i) - 1.2) / 4; tp.setX(i, (i % 2 ? 0.09 : -0.09) + 0.5 * u * Math.sin(ph(f, 26) + u * 5)); }
    tp.needsUpdate = true;
    // butterflies: a lazy figure-eight (period 104), wings on 4-frame steps (two drawings, never a per-frame strobe)
    for (const fl of this.flies) {
      const a = ph(f, 104) + fl.p * TAU;
      fl.m.position.set(fl.c.x + 0.22 * Math.sin(a), fl.c.y + 0.1 * Math.sin(2 * a) + 0.03 * Math.sin(ph(f, 26)), fl.c.z + 0.18 * Math.cos(a));
      fl.m.lookAt(fl.m.position.x * 0.2, fl.m.position.y, 4);
      const open = Math.floor(((((f + Math.round(fl.p * 13)) % 8) + 8) % 8) / 4) === 0, uv = fl.geo.getAttribute("uv") as THREE.BufferAttribute, u0 = open ? 0 : 0.5;
      for (let i = 0; i < uv.count; i++) uv.setX(i, u0 + (i % 2) * 0.5);
      uv.needsUpdate = true;
    }
  }
}
