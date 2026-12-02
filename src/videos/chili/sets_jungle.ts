// OWNER: agent a (sets). THE JUNGLE RIDGE + THE VALLEY (local to JUNGLE, sets_layout JUNGLED; shots 6, 7, 8 "jungle": THE TURN).
// Lit by the WORLD rig (bridge two-tone + the shadow map) with the jungle look's ONE warm low sun from BEHIND the bush (looks
// SUN_BEARING jungle: a backlight), so everything facing the lens sits in cool blue-green shade; the leaves, the bush, the
// ridge-top grasses and the far ridges use sets_mat rimMat: a warm FRESNEL RIM on every edge the sun is behind (glowing leaf
// edges, glossy pepper rims) + a soft leaf translucency. All of it is a function of nothing but its own geometry: the jungle
// draws IDENTICALLY for shots 6, 7, 8 (the seamless boundaries 695 + 784).
//   THE RIDGE (z > RIDGE_Z): a mossy jungle floor (moss, roots, rocks, ferns, little pink orchids), clear where the cast stands
//     (BEANJ_L), the bird's stroll strip (z 0.5 .. 1.1) and the camera spaces; banks rising at the sides; ridge-top grasses + a
//     fern line on the lip, silhouetted against the valley.
//   THE HERO CHILI BUSH (BUSH_L): woody stems, ~700 glossy dark leaves, white star flowers, ~80 small upright red + orange
//     peppers; its sturdy PERCH branch (PERCH_L: the bird's feet on its top at PERCH_L[1]); clear: the 4 hero peppers
//     (PEPPER_L(i)), the mother pepper (MOTHER_L) + her front, the sign's stake channel (SIGN_L) and the board's plane.
//   FRAMING: a banana plant + monstera (right), a monstera + a tree fern (left, low: the watermark corner stays clear).
//   THE VALLEY: the ridge falls away into a jungle valley (lumpy canopy), a winding river, the sprout slopes (open grass at
//     SPROUT_L(i): the ground passes EXACTLY through them), rolling hills, then three far RIDGES fading into layered blue haze,
//     a far WATERFALL (left, low), golden-pink clouds low on the horizon.
// Keep JUNGLED's camera spaces EMPTY: |x| < 1.5, y 0.8 .. 2.0, z 1.4 .. 4.6 and the crane path over the bush (y 2.5 .. 4.0, z 3 .. -1).
import * as THREE from "three";
import { JUNGLE, RIDGE_Z, BUSH_L, BUSH_H, BUSH_R, PERCH_L, PEPPER_L, MOTHER_L, BEANJ_L, SIGN_L, SIGN_Y, SIGN_W, SIGN_H, SPROUT_N, SPROUT_L, CHILI_PAL, C7_EYE } from "./story";
import { Bat, TRS, V3 } from "./sets_kit";
import { hm, hp, rimMat, vn, sm, heightGrid, spread, leafGeo, leafAt } from "./sets_mat";
import { ctex, rng, grassHD, cloudHD } from "../bridge/paint";
import { NOINK } from "../bridge/ink";

const TAU = Math.PI * 2;
// ---------------------------------------------------------------- the ground (local)
/** the base terrain: the ridge (y ~0) for z > RIDGE_Z, its rounded lip, the valley floor, the rolling hills */
const base = (x: number, z: number) => {
  if (z > RIDGE_Z) {
    const bank = 0.55 * sm((Math.abs(x) - 2.4) / 2.5) * (1 + 0.3 * Math.sin(z * 0.9 + x));
    const quiet = 1 - sm((2.6 - Math.abs(x)) / 0.8) * sm((z + 2.2) / 0.6);            // flat where the cast + cameras are
    return bank + 0.05 * (vn(x * 0.9, z * 0.9) - 0.5) * quiet;
  }
  const d = RIDGE_Z - z;
  const lip = -0.25 * d * d * (d < 1 ? 1 : 0) - (d >= 1 ? 0.25 + (d - 1) * 1.15 : 0);   // a rounded lip, then a steep drop
  const fall = Math.max(lip, -11.5 + 1.6 * Math.sin(x / 7 + 0.4) + 1.2 * Math.sin(x / 3.3 - z / 4.1));
  const roll = sm((d - 18) / 30) * (4 * Math.sin(x / 13 + 1.1) * Math.sin(z / 17) + 2.5 * Math.sin(x / 6.5 - z / 9));
  const hills = sm((d - 40) / 60) * (9 + 7 * Math.sin(x / 21 + 0.6) + 4 * Math.sin(x / 9.5 - z / 14));
  return fall + roll + hills;
};
/** gaussian corrections so the ground passes EXACTLY through the sprout spots (props' SPROUT_L) */
const SP = Array.from({ length: SPROUT_N }, (_, i) => SPROUT_L(i));
const SIG = 2.6;
const CORR = (() => {
  const n = SP.length, A = SP.map((p) => SP.map((q) => Math.exp(-((p[0] - q[0]) ** 2 + (p[2] - q[2]) ** 2) / (2 * SIG * SIG)))), b = SP.map((p) => p[1] - base(p[0], p[2]));
  for (let i = 0; i < n; i++) { let m = i; for (let k = i + 1; k < n; k++) if (Math.abs(A[k][i]) > Math.abs(A[m][i])) m = k; [A[i], A[m]] = [A[m], A[i]]; [b[i], b[m]] = [b[m], b[i]]; for (let k = i + 1; k < n; k++) { const f = A[k][i] / A[i][i]; for (let j = i; j < n; j++) A[k][j] -= f * A[i][j]; b[k] -= f * b[i]; } }
  const w = new Array(n).fill(0); for (let i = n - 1; i >= 0; i--) { let s = b[i]; for (let j = i + 1; j < n; j++) s -= A[i][j] * w[j]; w[i] = s / A[i][i]; }
  return w as number[];
})();
/** the drawn ground height (local) */
export const groundY = (x: number, z: number) => {
  let y = base(x, z);
  const k = sm((RIDGE_Z - 2 - z) / 3);
  if (k > 0) for (let i = 0; i < SP.length; i++) y += k * CORR[i] * Math.exp(-((x - SP[i][0]) ** 2 + (z - SP[i][2]) ** 2) / (2 * SIG * SIG));
  return y;
};
const RIVER: [number, number][] = [[-120, -170], [-70, -120], [-38, -88], [-16, -62], [-24, -44], [-6, -33], [16, -36], [30, -48], [52, -58], [90, -70], [160, -110]];

// ---------------------------------------------------------------- keep-outs on the ridge + in the bush
const BX = BUSH_L[0], BZ = BUSH_L[2];
/** the ground-cover keep-out: the cast's feet, the stroll strip, the cameras (only <= 4 cm moss there) */
const clearFloor = (x: number, z: number) =>
  Math.hypot(x - BEANJ_L[0], z - BEANJ_L[2]) < 0.75 || (z > 0.35 && z < 1.25 && x > -2.0 && x < 2.0) || (Math.abs(x) < 1.7 && z > 1.2) || Math.hypot(x - BX, z - BZ) < BUSH_R * 0.9 || Math.hypot(x - SIGN_L[0], z - SIGN_L[2]) < 0.3;
/** a leaf / pepper / flower spot in the bush that must stay clear */
const bushKeep = (p: THREE.Vector3) => {
  const [mx, my, mz] = MOTHER_L, [px, py, pz] = PERCH_L;
  if (p.x > mx - 0.3 && p.x < mx + 0.3 && p.y > my - 0.33 && p.y < my + 0.32 && p.z > mz - 0.16) return true;          // the mother pepper + her front
  if (p.x > px - 0.24 && p.x < px + 0.26 && p.y > py - 0.02 && p.y < py + 0.55 && p.z > pz - 0.24) return true;          // the bird on the perch
  if (p.x > px - 0.3 && p.x < px + 0.3 && p.y > py - 0.3 && p.y < py + 0.6 && p.z > pz + 0.02) return true;            // nothing in front of the perch
  for (let i = 0; i < 4; i++) { const q = PEPPER_L(i); if (Math.hypot(p.x - q[0], p.y - q[1], p.z - q[2]) < 0.1) return true; }   // the 4 hero peppers
  if (Math.hypot(p.x - SIGN_L[0], p.z - SIGN_L[2]) < 0.17) return true;                                                  // the stake channel
  if (p.z > SIGN_L[2] - 0.09 && p.x > SIGN_L[0] - SIGN_W / 2 - 0.05 && p.x < SIGN_L[0] + SIGN_W / 2 + 0.05 && p.y > SIGN_Y - SIGN_H / 2 - 0.12) return true;   // the board's plane (>= 2 cm behind it)
  return false;
};

// ---------------------------------------------------------------- textures
const floorTex = () => ctex("chJuFloor", 1024, 1024, (g, r) => {
  g.fillStyle = "#ffffff"; g.fillRect(0, 0, 1024, 1024);
  for (let i = 0; i < 160; i++) { const x = r() * 1024, y = r() * 1024, s = 40 + 120 * r(); const gr = g.createRadialGradient(x, y, 0, x, y, s); gr.addColorStop(0, `rgba(${r() < 0.5 ? "190,230,150" : "120,90,60"},0.25)`); gr.addColorStop(1, "rgba(0,0,0,0)"); g.fillStyle = gr; g.fillRect(x - s, y - s, 2 * s, 2 * s); }
  for (let i = 0; i < 900; i++) { const x = r() * 1024, y = r() * 1024, a = r() * TAU, L = 8 + 14 * r(); g.fillStyle = r() < 0.6 ? "rgba(70,110,50,0.35)" : "rgba(150,110,60,0.3)"; g.beginPath(); g.ellipse(x, y, L, L * 0.4, a, 0, TAU); g.fill(); }
});
const waterfallTex = () => ctex("chJuFall", 128, 512, (g, r) => {
  g.clearRect(0, 0, 128, 512);
  for (let i = 0; i < 40; i++) { const x = 14 + r() * 100, w = 4 + 10 * r(); const gr = g.createLinearGradient(0, 0, 0, 512); gr.addColorStop(0, "rgba(255,255,255,0.95)"); gr.addColorStop(1, "rgba(220,240,255,0.7)"); g.fillStyle = gr; g.fillRect(x, 0, w, 512); }
  const e = g.createLinearGradient(0, 0, 128, 0); e.addColorStop(0, "rgba(0,0,0,1)"); e.addColorStop(0.15, "rgba(0,0,0,0)"); e.addColorStop(0.85, "rgba(0,0,0,0)"); e.addColorStop(1, "rgba(0,0,0,1)");
  g.globalCompositeOperation = "destination-out"; g.fillStyle = e; g.fillRect(0, 0, 128, 512);
});

/** the bush's foliage lobes: dark glossy green with leaf-shaped dabs (lighter on top), seamless round a sphere */
const lobeTex = () => ctex("chJuLobeTex", 512, 256, (g, r) => {
  g.fillStyle = "#ffffff"; g.fillRect(0, 0, 512, 256);
  for (let i = 0; i < 520; i++) {
    const x = r() * 512, y = 8 + r() * 240, a = r() * TAU, L = 9 + 9 * r(), light = r() < (y < 128 ? 0.6 : 0.3);
    for (const ox of [-512, 0, 512]) { g.fillStyle = light ? "rgba(230,255,200,0.32)" : "rgba(10,50,20,0.28)"; g.beginPath(); g.ellipse(x + ox, y, L, L * 0.42, a, 0, TAU); g.fill(); }
  }
});

export class JungleShell {
  root = new THREE.Group();
  constructor() {
    const R = this.root, r = rng(5101);
    R.position.set(...JUNGLE);
    const near = new Bat(), nc = new Bat(), far = new Bat();
    const leafM = rimMat("chJuLeaf", { vertexColors: true, side: THREE.DoubleSide, shininess: 50, specular: "#4a6a4a", rim: 1.1, trans: 0.28 });
    const bigLeafM = rimMat("chJuBigLeaf", { vertexColors: true, side: THREE.DoubleSide, shininess: 30, specular: "#2a3a2a", rim: 1.3, trans: 0.55 });
    const barkM = rimMat("chJuBark", { vertexColors: true, rim: 0.7, trans: 0, rimCol: "#ff9a50" });
    const podM = rimMat("chJuPod", { vertexColors: true, shininess: 90, specular: "#ffd8c0", rim: 1.6, trans: 0.2, rimCol: "#ffc080", transCol: "#ff5030" });
    const petM = rimMat("chJuPetal", { vertexColors: true, side: THREE.DoubleSide, rim: 0.9, trans: 0.5, transCol: "#fff0c0" });
    const rockM = rimMat("chJuRock", { vertexColors: true, rim: 0.6, trans: 0 });
    // ================================================== THE GROUND (ridge + valley + hills): one height grid
    {
      const xs = spread(6, 0.12, 420, 1.07, 30);
      const zs: number[] = []; for (let z = 12; z > -4; z -= 0.12) zs.push(+z.toFixed(3)); { let z = -4, s = 0.12; while (z > -420) { s = Math.min(14, s * 1.045); z -= s; zs.push(z); } }
      const moss = new THREE.Color("#5e9a4a"), soil = new THREE.Color("#8a7a52"), canopy = new THREE.Color("#3f8a3e"), canopy2 = new THREE.Color("#5aa448"), grassC = new THREE.Color("#b8e070"), far2 = new THREE.Color("#6a8a9a");
      const g = heightGrid(xs, zs, groundY, (x, z, y, c) => {
        if (z > RIDGE_Z + 0.4) { const n = vn(x * 1.3, z * 1.3); c.copy(moss).lerp(soil, 0.35 * n + 0.25 * sm((Math.hypot(x - BX, z - BZ) - 0.3) / -0.4)); return; }
        const n = vn(x / 3.5, z / 3.5);
        c.copy(canopy).lerp(canopy2, n);
        // open grass round the sprout spots
        let gk = 0; for (const p of SP) gk = Math.max(gk, 1 - sm((Math.hypot(x - p[0], z - p[2]) - 2.0) / 1.2)); c.lerp(grassC, gk);
        c.lerp(far2, sm((RIDGE_Z - z - 60) / 260) * 0.6);
        void y;
      }, 3);
      const m = new THREE.Mesh(g, rimMat("chJuGround", { map: (() => { const t = floorTex().clone(); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.needsUpdate = true; return t; })(), vertexColors: true, rim: 0.35, trans: 0.1, transCol: "#a8ff60" }));
      m.receiveShadow = true; m.castShadow = true; R.add(m);
      void grassHD;
    }
    // ================================================== THE RIVER (a bright ribbon on the valley floor) + the far WATERFALL
    {
      const curve = new THREE.CatmullRomCurve3(RIVER.map(([x, z]) => V3(x, 0, z))), pts = curve.getSpacedPoints(300);
      const pos: number[] = [], idx: number[] = [];
      pts.forEach((q, i) => {
        const a = pts[Math.max(0, i - 1)], b2 = pts[Math.min(pts.length - 1, i + 1)], tx = b2.x - a.x, tz = b2.z - a.z, tl = Math.hypot(tx, tz) || 1, w = 2.2 + 2.5 * sm((-q.z - 40) / 120);
        for (const u of [-w, w]) { const x = q.x - (tz / tl) * u, z = q.z + (tx / tl) * u; pos.push(x, groundY(x, z) + 0.6, z); }
      });
      for (let i = 0; i < pts.length - 1; i++) { const a = i * 2; idx.push(a, a + 2, a + 1, a + 1, a + 2, a + 3); }
      const rg = new THREE.BufferGeometry(); rg.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3)); rg.setIndex(idx); rg.computeVertexNormals();
      const rm = new THREE.Mesh(rg, hp("chJuRiver", { color: "#7ab8e0", emissive: "#3a6a9a", shininess: 90, specular: "#ffe0b0", side: THREE.DoubleSide, polygonOffset: true, polygonOffsetFactor: -4, polygonOffsetUnits: -8 }));
      rm.receiveShadow = true; R.add(rm);
      // (qa) the far waterfall + its cliff are gone: at the left edge of C6wide they read as a blue fridge / a stack of gems
    }
    // ================================================== FAR RIDGES (three layers, fading into the blue haze) + ridge trees
    {
      const ridge = (zc: number, h: number, amp: number, seed: number, col: string) => {
        const N = 180, pos: number[] = [], cl: number[] = [], idx: number[] = [], c = new THREE.Color(col), q = rng(seed);
        const ph = [q() * 6, q() * 6, q() * 6];
        for (let i = 0; i <= N; i++) {
          const x = -900 + (1800 * i) / N, hh = h + amp * (0.55 * Math.sin(x / 90 + ph[0]) + 0.3 * Math.sin(x / 37 + ph[1]) + 0.15 * Math.sin(x / 13 + ph[2]));
          const bump = Math.pow(vn(x / 6 + seed, 1), 2) * amp * 0.12;
          for (const [y, dz] of [[-30, 30], [hh * 0.7, 6], [hh + bump, 0]] as [number, number][]) { pos.push(x, y, zc + dz + 8 * Math.sin(x / 70 + ph[1])); cl.push(c.r, c.g, c.b); }
        }
        for (let i = 0; i < N; i++) for (let k = 0; k < 2; k++) { const a = i * 3 + k, b2 = a + 1, d = a + 3, e = d + 1; idx.push(a, d, b2, b2, d, e); }
        const g = new THREE.BufferGeometry(); g.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute("color", new THREE.Float32BufferAttribute(cl, 3)); g.setIndex(idx); g.computeVertexNormals();
        const m = new THREE.Mesh(g, rimMat("chJuRidge" + seed, { vertexColors: true, side: THREE.DoubleSide, rim: 1.1, trans: 0 })); R.add(m);
      };
      ridge(-150, 6, 7, 11, "#4a8a5a"); ridge(-240, 12, 12, 23, "#4a7a7a"); ridge(-380, 22, 20, 37, "#5a7a8a");
    }
    // ================================================== THE HERO CHILI BUSH: soft glossy foliage LOBES (no see-through, no stick
    // tangle) dressed with a leafy fringe, white star flowers + small upright peppers; woody stems under the mass; the PERCH
    {
      const [bx, , bz] = BUSH_L, H = BUSH_H;
      const LOBES: [number, number, number, number][] = [[0.6, 0.78, -1.08, 0.55], [0.13, 0.82, -1.0, 0.42], [1.08, 0.86, -1.08, 0.42], [0.42, 1.3, -1.1, 0.44], [0.92, 1.28, -1.22, 0.4], [0.66, 1.45, -1.25, 0.32], [0.6, 0.42, -0.84, 0.36], [0.2, 0.44, -0.92, 0.3], [1.0, 0.44, -0.94, 0.3]];
      const inOther = (p: THREE.Vector3, self: number, m = 0.03) => LOBES.some((L, j) => j !== self && Math.hypot(p.x - L[0], p.y - L[1], p.z - L[2]) < L[3] - m);
      const lobeM = rimMat("chJuLobe", { map: lobeTex(), vertexColors: true, shininess: 45, specular: "#3a5a3a", rim: 1.0, trans: 0.25, transCol: "#c8ff70" });
      const sg = new THREE.SphereGeometry(1, 28, 18), LC = ["#2f7a38", "#368438", "#2a7034", "#33803c", "#3a883e"];
      LOBES.forEach(([x, y, z, rr], i) => near.add(sg, lobeM, TRS(x, y, z, i * 1.3, 0, 0, [rr, rr * 0.94, rr]), LC[i % LC.length]));
      // woody stems from the base up into the mass + the trunk foot
      for (let i = 0; i < 5; i++) { const a = (i / 5) * TAU + 0.6, L = LOBES[[0, 1, 2, 6, 7][i]]; nc.tube(barkM, [V3(bx + 0.03 * Math.cos(a), -0.04, bz + 0.03 * Math.sin(a)), V3(bx + 0.12 * Math.cos(a), 0.22, bz + 0.1 * Math.sin(a)), V3(L[0], L[1] - L[3] * 0.5, L[2])], 0.028, 14, i % 2 ? "#6a4a2a" : "#7a5634", 6); }
      nc.lathe(barkM, [[0.001, 0.3], [0.06, 0.28], [0.08, 0.1], [0.14, -0.04], [0.001, -0.06]], TRS(bx, 0, bz), 10, "#5a3e22");
      // THE PERCH: a sturdy branch out of the mass to the front-right; its top surface at PERCH_L[1] where the bird stands
      const [px, py, pz] = PERCH_L, pr = 0.034;
      const perch = [V3(0.68, 1.12, -1.02), V3(0.86, 1.3, -0.8), V3(px - 0.15, py - pr - 0.004, pz - 0.08), V3(px, py - pr, pz), V3(px + 0.2, py - pr + 0.005, pz + 0.06), V3(px + 0.33, py - pr + 0.03, pz + 0.07)];
      near.tube(barkM, perch, pr, 40, "#7a5634", 10);
      near.tube(barkM, [V3(px + 0.3, py - pr + 0.03, pz + 0.07), V3(px + 0.42, py + 0.08, pz + 0.02), V3(px + 0.5, py + 0.17, pz - 0.02)], 0.012, 10, "#7a5634", 6);
      for (const [dx, dy] of [[0.47, 0.18], [0.52, 0.2]]) near.add(leafGeo(0.17, 0.07, 8, 0.25, 0.14), leafM, leafAt(V3(px + dx, py + dy - 0.03, pz - 0.02), V3(0.6, 0.8, 0.1), V3(0, 0.3, 1), 1), "#4a9a44");
      // the leafy FRINGE: leaves on the lobes' visible surfaces (+ the silhouette), tips out + up
      const lg = [leafGeo(0.22, 0.085, 8, 0.25, 0.14), leafGeo(0.18, 0.07, 8, 0.22, 0.12), leafGeo(0.26, 0.1, 8, 0.25, 0.16)];
      const GREENS = ["#2f7a3a", "#3a8a40", "#26703a", "#4a9a44", "#33803e"];
      const onLobe = (i: number, front: number) => {
        const [x, y, z, rr] = LOBES[i];
        for (let k = 0; k < 30; k++) {
          const u = r() * TAU, v = Math.asin(r() * 2 - 1), n = V3(Math.cos(u) * Math.cos(v), Math.sin(v), Math.sin(u) * Math.cos(v));
          if (n.z < front) continue;
          const p = V3(x, y, z).addScaledVector(n, rr * 0.97);
          if (inOther(p, i) || bushKeep(p) || p.y > H || p.y < 0.12) continue;
          return { p, n };
        }
        return null;
      };
      for (let i = 0; i < LOBES.length; i++) for (let k = 0; k < Math.round(LOBES[i][3] * 105); k++) {
        const s = onLobe(i, -0.35); if (!s) continue;
        // leaves lie ON the mass like overlapping scales (tips up + a little out): a leafy surface, never a spiky burr
        const up = V3((r() - 0.5) * 0.9, 1, (r() - 0.5) * 0.9), tan = up.sub(s.n.clone().multiplyScalar(up.dot(s.n))).normalize(), dir = tan.multiplyScalar(0.85).addScaledVector(s.n, 0.35 + 0.2 * r()).normalize();
        near.add(lg[Math.floor(r() * 3)], leafM, leafAt(s.p.clone().addScaledVector(s.n, -0.025), dir, s.n, 1.0 + 0.35 * r()), GREENS[Math.floor(r() * GREENS.length)]);
      }
      // white STAR FLOWERS (5 petals + a yellow-green eye)
      const pet = new THREE.ConeGeometry(0.018, 0.055, 4).rotateZ(Math.PI).translate(0, 0.0275, 0).scale(1, 1, 0.3);
      for (let i = 0; i < 60; i++) {
        const s = onLobe(Math.floor(r() * LOBES.length), 0.1); if (!s) continue;
        const M = leafAt(s.p.clone().addScaledVector(s.n, 0.012), V3(0, 1, 0).cross(s.n).normalize().add(V3(0, 0.001, 0)), s.n, 1);
        for (let k = 0; k < 5; k++) near.add(pet, petM, M.clone().multiply(new THREE.Matrix4().makeRotationZ((k / 5) * TAU)).multiply(new THREE.Matrix4().makeRotationX(-0.25)), "#fffaf0");
        near.sph(petM, M.clone().multiply(TRS(0, 0, 0.012, 0, 0, 0, 0.014)), 6, "#d8e870");
      }
      // small upright PEPPERS (bird's-eye: they point UP), glossy red + orange + a few green, on short stems
      const podG = new THREE.ConeGeometry(0.024, 0.12, 10, 3).translate(0, 0.06, 0), capG = new THREE.SphereGeometry(0.022, 8, 5, 0, TAU, 0, Math.PI / 2).rotateX(Math.PI);
      for (let i = 0, m2 = 0; i < 400 && m2 < 90; i++) {
        const s = onLobe(Math.floor(r() * LOBES.length), -0.1); if (!s || s.n.y < -0.4) continue;
        const P = s.p.clone().addScaledVector(s.n, 0.03), col = r() < 0.62 ? (r() < 0.5 ? CHILI_PAL.red : "#d81a14") : r() < 0.7 ? "#ff7a1a" : "#4aa83a";
        const M = TRS(P.x, P.y, P.z, r() * TAU, (r() - 0.5) * 0.5 + s.n.z * 0.25, -s.n.x * 0.35, 0.85 + 0.4 * r());
        near.add(podG, podM, M.clone().multiply(new THREE.Matrix4().makeTranslation(0, 0.012, 0)), col);
        near.add(capG, leafM, M.clone().multiply(new THREE.Matrix4().makeTranslation(0, 0.014, 0)), "#3f8a2a");
        m2++;
      }
    }
    // ================================================== FRAMING PLANTS: banana + monstera (right), monstera + tree fern (left, low)
    {
      const banana = (x: number, z: number, h: number, seed: number) => {
        const q = rng(seed), y0 = groundY(x, z);
        nc.lathe(barkM, [[0.001, 0], [0.12, 0], [0.09, h * 0.5], [0.06, h], [0.001, h]], TRS(x, y0, z), 10, "#6a8a3a");
        const bl = leafGeo(1.5, 0.42, 14, 0.12, 0.35, 0);
        for (let i = 0; i < 6; i++) { const a = (i / 6) * TAU + q(), dir = V3(Math.cos(a) * 0.9, 0.7 + 0.4 * q(), Math.sin(a) * 0.9); near.add(bl, bigLeafM, leafAt(V3(x, y0 + h, z), dir, V3(0, 1, 0).add(V3(Math.cos(a), 0, Math.sin(a)).multiplyScalar(-0.3)), 0.9 + 0.3 * q()), i % 2 ? "#4a9a3a" : "#3a8a34"); }
      };
      const monstera = (x: number, z: number, s: number, seed: number, face: THREE.Vector3) => {
        const q = rng(seed), y0 = groundY(x, z), ml = leafGeo(0.75 * s, 0.6 * s, 10, 0.1, 0.12, 1);
        for (let i = 0; i < 7; i++) {
          const a = (i / 7) * TAU + q(), L = (0.5 + 0.5 * q()) * s, tip = V3(x + Math.cos(a) * L * 0.6, y0 + L * (0.7 + 0.3 * q()), z + Math.sin(a) * L * 0.5);
          nc.tube(barkM, [V3(x, y0, z), V3(x + Math.cos(a) * L * 0.2, y0 + L * 0.5, z + Math.sin(a) * L * 0.15), tip], 0.012 * s, 10, "#4a7a2a", 5);
          near.add(ml, bigLeafM, leafAt(tip, V3(Math.cos(a), 0.35, Math.sin(a) * 0.6 + face.z * 0.4), face.clone().add(V3(0, 0.6, 0)), 1), q() < 0.5 ? "#2f7a34" : "#3a8a3a");
        }
      };
      banana(4.3, -0.6, 1.5, 71); banana(4.0, 1.4, 1.2, 72);
      monstera(2.3, -0.4, 1.2, 81, V3(-0.5, 0, 1)); monstera(-2.5, -1.4, 1.0, 82, V3(0.5, 0, 1)); monstera(-3.2, 0.9, 0.9, 83, V3(0.6, 0, 1));
      // a small tree fern (left, its crown below the watermark band: y < 1.9)
      { const x = -2.2, z = -2.3, y0 = groundY(x, z), fl = leafGeo(0.9, 0.22, 12, 0.05, 0.4, 1); nc.lathe(barkM, [[0.001, 0], [0.09, 0], [0.07, 1.4], [0.001, 1.45]], TRS(x, y0, z), 8, "#5a4a2a"); for (let i = 0; i < 9; i++) { const a = (i / 9) * TAU; near.add(fl, leafM, leafAt(V3(x, y0 + 1.42, z), V3(Math.cos(a), 0.25, Math.sin(a)), V3(0, 1, 0), 1), "#4a9a3a"); } }
    }
    // ================================================== GROUND COVER: ferns, mossy rocks, roots, orchids, ridge-lip grasses
    {
      const fern = (x: number, z: number, s: number, seed: number) => {
        const q = rng(seed), y0 = groundY(x, z), fl = leafGeo(0.5 * s, 0.12 * s, 12, 0.05, 0.55, 0);
        for (let i = 0; i < 9; i++) { const a = (i / 8) * TAU + q() * 0.5; near.add(fl, leafM, leafAt(V3(x, y0 + 0.02, z), V3(Math.cos(a), 0.7 + 0.3 * q(), Math.sin(a)), V3(0, 1, 0), 1), q() < 0.5 ? "#3f8a3a" : "#4a9a40"); }
      };
      // ferns in front of the bush base (they hide the sign's board before the hoist) + scattered round the ridge
      for (const [x, z, s] of [[-0.15, 0.06, 1.05], [0.32, 0.1, 1.15], [0.78, 0.04, 1.0], [1.22, -0.12, 0.9], [-0.42, -0.42, 0.9]] as [number, number, number][]) fern(x, z, s, Math.round(x * 100 + 500));
      for (let i = 0, k = 0; i < 300 && k < 26; i++) { const x = (r() - 0.5) * 9, z = 2.8 - r() * 5.4; if (clearFloor(x, z) || z < RIDGE_Z + 0.3) continue; fern(x, z, 0.7 + 0.6 * r(), 600 + i); k++; }
      // mossy rocks (right of the bush + left back)
      for (const [x, z, s] of [[1.95, -1.7, 0.42], [2.3, -1.2, 0.28], [-1.55, -2.0, 0.36], [-1.9, -1.6, 0.22], [1.6, 1.9, 0.2]] as [number, number, number][]) {
        const y0 = groundY(x, z); near.add(new THREE.IcosahedronGeometry(1, 2), rockM, TRS(x, y0 + s * 0.3, z, r() * 3, 0, 0, [s * 1.2, s * 0.75, s]), "#8a8a7a");
        near.add(new THREE.SphereGeometry(1, 12, 6, 0, TAU, 0, Math.PI / 2), rimMat("chJuMoss", { vertexColors: true, rim: 1.0, trans: 0.3 }), TRS(x, y0 + s * 0.62, z, 0, 0, 0, [s * 0.9, s * 0.35, s * 0.75]), "#5a9a3a");
      }
      // roots snaking from the bush across the floor (low)
      for (let i = 0; i < 5; i++) { const a = -0.4 + i * 0.7, pts = [0, 0.3, 0.6, 0.95].map((u) => { const x = BX + Math.cos(a) * (0.15 + u * 0.9), z = BZ + Math.sin(a) * (0.12 + u * 0.7); return V3(x, groundY(x, z) + 0.02 * (1 - u), z); }); if (pts.some((p) => Math.hypot(p.x - SIGN_L[0], p.z - SIGN_L[2]) < 0.2)) continue; nc.tube(barkM, pts, 0.03, 16, "#6a4a2a", 6); }
      // little pink orchids + moss cushions
      for (let i = 0, k = 0; i < 200 && k < 18; i++) { const x = (r() - 0.5) * 7, z = 2.5 - r() * 4.8; if (clearFloor(x, z) || z < RIDGE_Z + 0.4) continue; const y0 = groundY(x, z); nc.rod(barkM, V3(x, y0, z), V3(x, y0 + 0.18, z), 0.004, 4, "#4a8a3a"); for (let p = 0; p < 5; p++) near.sph(petM, TRS(x + 0.03 * Math.cos(p * 1.26), y0 + 0.19, z + 0.03 * Math.sin(p * 1.26), 0, 0, 0, [0.025, 0.012, 0.025]), 6, p % 2 ? "#f06aa8" : "#ff9ac8"); k++; }
      // ridge-lip grasses (silhouetted against the valley, warm rims)
      const blade = new THREE.ConeGeometry(0.012, 1, 4).translate(0, 0.5, 0);
      for (let i = 0; i < 160; i++) {
        const x = (r() - 0.5) * 12, z = RIDGE_Z + 0.25 - r() * 0.9, y0 = groundY(x, z); if (Math.abs(x - BX) < 0.9 && z > -2.2) continue;
        for (let k = 0; k < 5; k++) { const h = 0.18 + 0.32 * r(); near.add(blade, leafM, TRS(x + (r() - 0.5) * 0.08, y0 - 0.02, z + (r() - 0.5) * 0.08, r() * 3, (r() - 0.5) * 0.6, (r() - 0.5) * 0.6, [1, h, 1]), r() < 0.5 ? "#7ab84a" : "#9ac85a"); }
      }
    }
    // ================================================== THE VALLEY'S CANOPY: clustered round crowns (a cauliflower jungle) + a few palms
    {
      const crownM = rimMat("chJuCrown", { map: lobeTex(), vertexColors: true, shininess: 20, specular: "#203020", rim: 0.9, trans: 0.25, transCol: "#c8ff70" });
      const ico = new THREE.SphereGeometry(1, 16, 10), CG = ["#3f8a3e", "#4a9a40", "#358038", "#5aa848", "#2f7a3a", "#62ae4c"];
      // the crane's sight lines down to every sprout stay open (C7rise / C7valley: no crown between the lens and a sprout)
      const EYE = V3(...C7_EYE), segD = (p: THREE.Vector3, a: THREE.Vector3, b: THREE.Vector3) => { const ab = b.clone().sub(a), t = Math.max(0, Math.min(1, p.clone().sub(a).dot(ab) / ab.lengthSq())); return p.distanceTo(a.clone().addScaledVector(ab, t)); };
      const clear = (x: number, z: number, rad: number) => {
        for (const p of SP) if (Math.hypot(x - p[0], z - p[2]) < 2.6 + rad) return false;
        const c = V3(x, groundY(x, z) + rad * 0.6, z);
        for (const p of SP) if (segD(c, EYE, V3(p[0], p[1] + 1.0, p[2])) < rad + 0.9) return false;
        return true;
      };
      for (let i = 0, k = 0; i < 2600 && k < 520; i++) {
        const z = RIDGE_Z - 3.5 - Math.pow(r(), 1.3) * 110, x = (r() - 0.5) * (40 + (RIDGE_Z - z) * 2.2), rad = (1.0 + 1.6 * r()) * sm((RIDGE_Z - z) / 12 + 0.35) + (RIDGE_Z - z) * 0.015;
        if (!clear(x, z, rad)) continue;
        const y0 = groundY(x, z), col = CG[Math.floor(r() * CG.length)];
        for (let j = 0; j < 3; j++) { const a = r() * TAU, d = j ? rad * 0.55 : 0, rr = rad * (j ? 0.7 + 0.2 * r() : 1); far.add(ico, crownM, TRS(x + Math.cos(a) * d, y0 + rad * 0.55 + (j ? rad * 0.25 * r() : 0), z + Math.sin(a) * d, r() * 3, 0, 0, [rr, rr * 0.8, rr]), col); }
        k++;
      }
    }
    near.build(R, true); nc.build(R, true); far.build(R, false);
    // ================================================== CLOUDS (low, golden-pink, on the horizon round the low sun)
    {
      const PAL = { lit: "#ffd0a0", mid: "#e8a0a0", shade: "#7a8ab8" }, q = rng(91);
      for (let i = 0; i < 9; i++) {
        const az = -0.7 + (1.5 * (i + q() * 0.8)) / 9, d = 2300 + 500 * q(), el = (1.5 + 4 * q() * q()) * (Math.PI / 180), w = 380 + 380 * q();
        const m = new THREE.Mesh(new THREE.PlaneGeometry(1, 0.5), new THREE.MeshBasicMaterial({ map: cloudHD(i + 40, PAL), transparent: true, depthWrite: false, fog: false }));
        m.position.set(Math.sin(az) * d * Math.cos(el), d * Math.sin(el) + 0.12 * w, -Math.cos(az) * d * Math.cos(el)); m.rotation.y = -az; m.scale.set(q() < 0.5 ? -w : w, w, 1);
        m.layers.set(NOINK); m.frustumCulled = false; m.renderOrder = 1; R.add(m);
      }
    }
    this.root.traverse((o) => { o.frustumCulled = false; });
    void hm;
  }
  update(_id: number, _t: number, _f: number) { /* static: one set for shots 6, 7, 8 (seamless) */ }
}
void waterfallTex;
