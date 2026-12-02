// OWNER: agent a (sets). THE MARKET STREET (local to STREET, sets_layout STREETD; shots 1, 4 (pop-art "peak"), 5). A storybook
// chili MARKET in the golden late afternoon, lit by the WORLD rig (bridge two-tone + the world sun's shadow map), so the cast,
// the props and the set agree and the "peak" look re-lights it pop-art at once (nose sets_park technique):
//   THE STREET (|x| < STREET_HW, z +14 .. -20): warm granite cobbles, a raised flagstone pavement both sides, kerbs, gutters.
//   THE STALLS (both sides, z -0.8 .. -19.8): painted plank counters, corner posts, SLOPING STRIPED AWNINGS with scalloped
//     valances reaching out over the street, CRATES + BASKETS HEAPED with glossy chilies (red, orange, green) + limes / garlic /
//     tomatoes, RISTRAS (strings of dried red chilies) hanging from the awning bars, potted geraniums. The LEFT side (the low
//     sun's side) has ALLEYS between its stalls + houses: the sun pours through them in long diagonal bars across the cobbles;
//     the left side's open corner by BEAN (z > -1.4: a low garden wall) lets the sun reach his spot.
//   THE HOUSES behind the stalls (plaster, shutters, tiled roofs) + PICTURE SIGNS on iron brackets (a pepper, a cup, a loaf:
//     NO words), BUNTING high across the street (z <= -14: above the watermark band in the hook framings).
//   THE PLAZA (z -20.5 .. -37.5): a round FOUNTAIN (right of centre), a big shade TREE (left: the calm green behind BEAN's head
//     in the hook), benches + lanterns, a dome TOWER (right), and a stone BALUSTRADE (z -34.5) over THE VIEW: sky + far hills
//     behind BEAN's head (calm, readable), golden clouds.
//   PEAK (shot 4): the same street re-lit by the "peak" look + a far pop-art SUNBURST in the sky (hot rays) + hot clouds.
// Keep STREETD's camera space EMPTY, nothing within 0.5 m of BEAN_L / THERMO_L, the tumbleweed lane (z TUMBLE_Z) clear.
// No text anywhere.
import * as THREE from "three";
import { STREET, SHOTS, CHILI_PAL } from "./story";
import { STREETD } from "./sets_layout";
import { Bat, TRS, V3 } from "./sets_kit";
import { hm, hp, rep2, heightGrid } from "./sets_mat";
import { ctex, rng, cobbleHD, stoneHD, cloudHD, CLOUD_GOLD } from "../bridge/paint";
import { Batch, addVeg, house } from "../bridge/build";
import { NOINK } from "../bridge/ink";

const INK = "#241726", TAU = Math.PI * 2, HW = STREETD.halfW;
const PAVE = 0.9;             // pavement width beyond the cobbles (|x| HW .. HW + PAVE): the stalls stand on it
const SX = HW + 0.08;         // the stall counters' street face (|x|)
const BACK = HW + PAVE + 0.35;// the house fronts (|x|)

// ---------------------------------------------------------------- textures
/** awning canvas: wide stripes + soft fold shading + a sun-faded top */
const awningTex = (a: string, b: string) => ctex("chStAwn" + a + b, 512, 256, (g, r) => {
  const n = 8, w = 512 / n;
  for (let i = 0; i < n; i++) { g.fillStyle = i % 2 ? b : a; g.fillRect(i * w, 0, w + 1, 256); }
  for (let i = 0; i < n * 2; i++) { const gr = g.createLinearGradient((i * w) / 2, 0, ((i + 1) * w) / 2, 0); gr.addColorStop(0, "rgba(255,255,255,0.1)"); gr.addColorStop(1, "rgba(60,20,20,0.1)"); g.fillStyle = gr; g.fillRect((i * w) / 2, 0, w / 2, 256); }
  for (let i = 0; i < 400; i++) { g.fillStyle = `rgba(${r() < 0.5 ? "255,250,230" : "80,40,30"},${0.04 * r()})`; g.fillRect(r() * 512, r() * 256, 3, 3); }
  g.fillStyle = "rgba(255,240,210,0.12)"; g.fillRect(0, 0, 512, 40);
});
/** the scalloped valance (alpha cut) under each awning's front edge, with an ink hem */
const valTex = (a: string, b: string) => ctex("chStVal" + a + b, 512, 64, (g) => {
  g.clearRect(0, 0, 512, 64);
  const n = 8, w = 512 / n;
  for (let i = 0; i < n; i++) {
    g.fillStyle = i % 2 ? b : a; g.beginPath(); g.moveTo(i * w, 0); g.lineTo((i + 1) * w, 0); g.lineTo((i + 1) * w, 30); g.arc((i + 0.5) * w, 30, w / 2, 0, Math.PI); g.closePath(); g.fill();
    g.strokeStyle = INK; g.lineWidth = 4; g.beginPath(); g.moveTo((i + 1) * w, 30); g.arc((i + 0.5) * w, 30, w / 2 - 2, 0, Math.PI); g.stroke();
  }
  g.fillStyle = INK; g.fillRect(0, 0, 512, 5);
});
/** painted plank fronts for the counters */
const plankTex = (c: string) => ctex("chStPlank" + c, 256, 256, (g, r) => {
  g.fillStyle = c; g.fillRect(0, 0, 256, 256);
  for (let i = 0; i < 5; i++) {
    const y = i * 51.2; g.fillStyle = `rgba(${r() < 0.5 ? "255,255,255" : "0,0,0"},${0.04 + 0.05 * r()})`; g.fillRect(0, y, 256, 51);
    g.fillStyle = "rgba(40,24,20,0.55)"; g.fillRect(0, y, 256, 3);
    for (let k = 0; k < 4; k++) { g.strokeStyle = "rgba(60,30,20,0.12)"; g.lineWidth = 1.5; g.beginPath(); const yy = y + 8 + r() * 36; g.moveTo(0, yy); g.bezierCurveTo(80, yy + 4, 170, yy - 4, 256, yy + 2); g.stroke(); }
  }
  for (let i = 0; i < 30; i++) { g.fillStyle = "rgba(255,245,225,0.35)"; g.fillRect(r() * 256, r() * 256, 6 + r() * 14, 2); }   // chipped paint
});
/** crate slats (raw wood, ink joints) */
const crateTex = () => ctex("chStCrate", 256, 256, (g, r) => {
  g.fillStyle = "#d2a46a"; g.fillRect(0, 0, 256, 256);
  for (let i = 0; i < 4; i++) {
    const y = i * 64 + 6; g.fillStyle = ["#d8ac72", "#c99a5e", "#ddb27a", "#c4955a"][i]; g.fillRect(0, y, 256, 52);
    for (let k = 0; k < 5; k++) { g.strokeStyle = "rgba(110,70,30,0.25)"; g.lineWidth = 1.5; g.beginPath(); const yy = y + 6 + r() * 40; g.moveTo(0, yy); g.bezierCurveTo(90, yy + 3, 160, yy - 3, 256, yy); g.stroke(); }
  }
  g.fillStyle = "rgba(40,24,20,0.7)"; for (let i = 0; i < 4; i++) g.fillRect(0, i * 64 + 2, 256, 4);
  g.fillStyle = "rgba(40,24,20,0.6)"; g.fillRect(0, 0, 6, 256); g.fillRect(250, 0, 6, 256);
});
const wickerTex = () => ctex("chStWicker", 256, 128, (g) => {
  g.fillStyle = "#c08a44"; g.fillRect(0, 0, 256, 128);
  for (let y = 0; y < 128; y += 16) for (let x = 0; x < 256; x += 16) { g.fillStyle = (x + y) % 32 ? "#d8a458" : "#a8743a"; g.beginPath(); g.ellipse(x + 8, y + 8, 8, 5, (x + y) % 32 ? 0.5 : -0.5, 0, TAU); g.fill(); }
  g.strokeStyle = "rgba(60,30,10,0.5)"; g.lineWidth = 2; for (let y = 0; y < 128; y += 16) { g.beginPath(); g.moveTo(0, y); g.lineTo(256, y); g.stroke(); }
});
/** a hanging PICTURE sign (no words): an oval board, a painted rim, the picture */
const picSignTex = (kind: "pepper" | "cup" | "loaf") => ctex("chStSign" + kind, 512, 384, (g) => {
  g.clearRect(0, 0, 512, 384);
  g.fillStyle = kind === "cup" ? "#2f6a5a" : kind === "loaf" ? "#7a3a2a" : "#f4e4c0";
  g.beginPath(); g.ellipse(256, 192, 236, 170, 0, 0, TAU); g.fill();
  g.strokeStyle = "#e8b84a"; g.lineWidth = 18; g.beginPath(); g.ellipse(256, 192, 214, 150, 0, 0, TAU); g.stroke();
  g.strokeStyle = INK; g.lineWidth = 9; g.beginPath(); g.ellipse(256, 192, 236, 170, 0, 0, TAU); g.stroke();
  g.lineJoin = "round"; g.lineCap = "round";
  if (kind === "pepper") {
    g.save(); g.translate(250, 110); g.rotate(-0.5);
    g.fillStyle = CHILI_PAL.red; g.strokeStyle = INK; g.lineWidth = 9;
    g.beginPath(); g.moveTo(-34, 0); g.quadraticCurveTo(-46, 130, 40, 200); g.quadraticCurveTo(20, 110, 34, 0); g.closePath(); g.fill(); g.stroke();
    g.strokeStyle = "rgba(255,190,170,0.9)"; g.lineWidth = 9; g.beginPath(); g.moveTo(-16, 30); g.quadraticCurveTo(-22, 110, 14, 160); g.stroke();
    g.fillStyle = CHILI_PAL.stem; g.strokeStyle = INK; g.lineWidth = 7; g.beginPath(); g.ellipse(0, 0, 46, 16, 0, 0, TAU); g.fill(); g.stroke();
    g.strokeStyle = CHILI_PAL.stemDk; g.lineWidth = 12; g.beginPath(); g.moveTo(0, -4); g.quadraticCurveTo(6, -40, 30, -52); g.stroke();
    g.restore();
  } else if (kind === "cup") {
    g.fillStyle = "#fff8ea"; g.strokeStyle = INK; g.lineWidth = 9;
    g.beginPath(); g.moveTo(170, 150); g.lineTo(330, 150); g.quadraticCurveTo(326, 270, 250, 280); g.quadraticCurveTo(174, 270, 170, 150); g.closePath(); g.fill(); g.stroke();
    g.beginPath(); g.arc(338, 200, 34, -1.2, 1.3); g.stroke();
    g.fillStyle = "#8a4a2a"; g.beginPath(); g.ellipse(250, 152, 78, 14, 0, 0, TAU); g.fill();
    g.strokeStyle = "rgba(255,255,255,0.9)"; g.lineWidth = 8;
    for (const x of [214, 250, 286]) { g.beginPath(); g.moveTo(x, 128); g.bezierCurveTo(x - 16, 108, x + 16, 92, x, 70); g.stroke(); }
    g.fillStyle = "#fff8ea"; g.strokeStyle = INK; g.lineWidth = 7; g.beginPath(); g.ellipse(250, 290, 110, 16, 0, 0, TAU); g.fill(); g.stroke();
  } else {
    g.fillStyle = "#e8a650"; g.strokeStyle = INK; g.lineWidth = 9;
    g.beginPath(); g.moveTo(120, 250); g.bezierCurveTo(110, 120, 400, 120, 392, 250); g.closePath(); g.fill(); g.stroke();
    g.strokeStyle = "#a8642a"; g.lineWidth = 10; for (const x of [190, 256, 322]) { g.beginPath(); g.moveTo(x - 22, 200); g.lineTo(x + 18, 160); g.stroke(); }
    g.fillStyle = "rgba(255,240,200,0.6)"; g.beginPath(); g.ellipse(210, 170, 50, 14, -0.3, 0, TAU); g.fill();
  }
});
/** the pop-art SUNBURST (peak only): hot rays round a pale core, soft outer edge (it sits far behind the town) */
const burstTex = () => ctex("chStBurst", 1024, 1024, (g) => {
  const c = 512, n = 28;
  g.clearRect(0, 0, 1024, 1024);
  for (let i = 0; i < n; i++) {
    const a0 = (i / n) * TAU, a1 = ((i + 0.5) / n) * TAU;
    g.fillStyle = i % 2 ? "rgba(255,214,90,0.85)" : "rgba(255,140,70,0.85)";
    g.beginPath(); g.moveTo(c, c); g.arc(c, c, 520, a0, a1); g.closePath(); g.fill();
  }
  const gr = g.createRadialGradient(c, c, 80, c, c, 512); gr.addColorStop(0, "rgba(0,0,0,0)"); gr.addColorStop(0.7, "rgba(0,0,0,0)"); gr.addColorStop(1, "rgba(0,0,0,1)");
  g.globalCompositeOperation = "destination-out"; g.fillStyle = gr; g.fillRect(0, 0, 1024, 1024); g.globalCompositeOperation = "source-over";
  const core = g.createRadialGradient(c, c, 0, c, c, 170); core.addColorStop(0, "rgba(255,250,210,1)"); core.addColorStop(0.7, "rgba(255,236,150,1)"); core.addColorStop(1, "rgba(255,200,90,0)");
  g.fillStyle = core; g.beginPath(); g.arc(c, c, 170, 0, TAU); g.fill();
});

// ---------------------------------------------------------------- layout
/** stall frontages per side [z0 (near), z1 (far), awning colours a + b, counter paint]; the gaps between the LEFT stalls are the sun alleys */
type Stall = [number, number, string, string, string];
const STALLS: Record<-1 | 1, Stall[]> = {
  [-1]: [[-1.6, -4.4, "#e8483a", "#fbf0dc", "#3f7f9a"], [-5.6, -8.6, "#3f8f5a", "#fbf0dc", "#c8603a"], [-9.8, -12.6, "#f0a030", "#fff4dc", "#4a6aa8"], [-13.8, -16.6, "#c83a5a", "#fbe8dc", "#5a8a4a"], [-17.8, -19.8, "#3a7ac8", "#fbf0dc", "#c8903a"]],
  [1]: [[-0.8, -3.6, "#f0a030", "#fff4dc", "#c8403a"], [-3.8, -7.4, "#c83a3a", "#fbf0dc", "#3a8a7a"], [-7.6, -11.0, "#3a7ac8", "#fff4dc", "#d8a040"], [-11.2, -14.6, "#e8603a", "#fbf0dc", "#5a7a4a"], [-14.8, -18.2, "#3f8f5a", "#fff4dc", "#a8403a"], [-18.4, -19.8, "#c83a5a", "#fbe8dc", "#3f7f9a"]],
};
const PLAZA_Z0 = -20.5, VIEW_Z = -34.5;
const FOUNT = { x: 3.4, z: -28.5 };
const TREE = { x: -6.4, z: -27 };

export class StreetShell {
  root = new THREE.Group();
  private gold: THREE.Mesh[] = []; private hot: THREE.Mesh[] = []; private burst: THREE.Mesh; private water: THREE.MeshLambertMaterial;
  constructor() {
    const R = this.root;
    R.position.set(...STREET);
    const near = new Bat(), nearNC = new Bat(), far = new Batch(), veg = new Batch();
    const plain = hm("chStPlainV", { vertexColors: true }), gloss = hp("chStGlossV", { vertexColors: true, shininess: 70, specular: "#ffe8d0" });
    // ================================================== THE GROUND: cobbles (street + plaza), flagstone pavements, kerbs, gutters
    {
      const cob = hm("chStCob", { map: rep2(cobbleHD(), 1 / 8, 1 / 8), vertexColors: true });
      const g = new THREE.PlaneGeometry(2 * HW, 34.6, 1, 1).rotateX(-Math.PI / 2).translate(0, 0, 14 - 17.3);
      const uv = g.getAttribute("uv") as THREE.BufferAttribute, p = g.getAttribute("position") as THREE.BufferAttribute;
      for (let i = 0; i < p.count; i++) uv.setXY(i, p.getX(i), -p.getZ(i));
      near.add(g, cob, undefined, "#ffffff");
      const pg = new THREE.PlaneGeometry(40, 16, 1, 1).rotateX(-Math.PI / 2).translate(0, -0.003, PLAZA_Z0 - 8 + 0.2);
      const puv = pg.getAttribute("uv") as THREE.BufferAttribute, pp = pg.getAttribute("position") as THREE.BufferAttribute;
      for (let i = 0; i < pp.count; i++) puv.setXY(i, pp.getX(i), -pp.getZ(i));
      near.add(pg, cob, undefined, "#f4ece0");
      const flag = hm("chStFlag", { map: rep2(stoneHD("chStFlagHD", ["#d8c6a8", "#ccb898", "#e0d0b4", "#c4b090"], "#9a8a72"), 1 / 3, 1 / 3), vertexColors: true });
      for (const s of [-1, 1]) {
        near.box(flag, s * (HW + 0.1), 0, 14, s * (HW + PAVE + 0.6), 0.07, PLAZA_Z0, "#ffffff");
        near.box(plain, s * HW, 0, 14, s * (HW + 0.1), 0.085, PLAZA_Z0, "#d8ccb4");                              // the kerb stones
        near.box(plain, s * (HW - 0.32), 0.0, 14, s * (HW - 0.06), 0.005, PLAZA_Z0, "#9a8c78");                 // the gutter line
      }
    }
    // ================================================== THE STALLS
    const crateM = hm("chStCrateM", { map: crateTex(), vertexColors: true }), wickM = hm("chStWickM", { map: rep2(wickerTex(), 2, 1), vertexColors: true });
    const wood = hm("chStWoodV", { vertexColors: true }), iron = hm("chStIronV", { vertexColors: true });
    const PODS = ["#e8241e", "#d81a1a", "#f0402a", "#ff7a1a", "#f8a020", "#4aa83a", "#2f8a2a", "#c81414"];
    const podG = new THREE.CapsuleGeometry(0.015, 1, 3, 7), tipG = new THREE.ConeGeometry(0.012, 0.035, 6), stemG = new THREE.CylinderGeometry(0.006, 0.008, 0.03, 5);
    /** a heap of chilies over a w x d top at y (domed), n pods; mix 0 = all red .. 1 = mixed colours */
    const heap = (cx: number, y: number, cz: number, w: number, d: number, n: number, mix: number, sd: number) => {
      const q = rng(sd);
      for (let i = 0; i < n; i++) {
        const u = q() * 2 - 1, v = q() * 2 - 1, dome = 1 - 0.55 * (u * u + v * v);
        const x = cx + u * w * 0.44, z = cz + v * d * 0.44, yy = y + dome * Math.min(w, d) * 0.3 * (0.6 + 0.4 * q());
        const col = q() < mix ? PODS[Math.floor(q() * PODS.length)] : PODS[Math.floor(q() * 3)];
        const L = 0.06 + 0.05 * q(), M = TRS(x, yy, z, q() * TAU, (q() - 0.5) * 2.4, (q() - 0.5) * 2.4);
        near.add(podG, gloss, M.clone().multiply(TRS(0, 0, 0, 0, 0, 0, [1, L, 1])), col);
        near.add(tipG, gloss, M.clone().multiply(TRS(0, -L * 0.5 - 0.024, 0, 0, Math.PI, 0)), col);
        nearNC.add(stemG, plain, M.clone().multiply(TRS(0, L * 0.5 + 0.02, 0)), "#3f8a2a");
      }
    };
    const roundHeap = (cx: number, y: number, cz: number, rad: number, n: number, col: string[], size: number, sd: number) => {
      const q = rng(sd), sg = new THREE.SphereGeometry(1, 10, 7);
      for (let i = 0; i < n; i++) {
        const a = q() * TAU, d = Math.sqrt(q()) * rad, yy = y + (1 - (d / rad) ** 2) * rad * 0.45, s = size * (0.85 + 0.3 * q());
        near.add(sg, gloss, TRS(cx + Math.cos(a) * d, yy, cz + Math.sin(a) * d, q() * 3, 0, 0, [s, s * 0.9, s]), col[Math.floor(q() * col.length)]);
      }
    };
    const crate = (cx: number, y: number, cz: number, w: number, d: number, h: number, sd: number, mix: number, yaw = 0) => {
      near.add(new THREE.BoxGeometry(w, h, d), crateM, TRS(cx, y + h / 2, cz, yaw), "#ffffff");
      heap(cx, y + h, cz, w, d, Math.round(w * d * 1300), mix, sd);
    };
    const basket = (cx: number, y: number, cz: number, rad: number, sd: number, fill: "chili" | "lime" | "tomato" | "garlic") => {
      near.lathe(wickM, [[0.001, 0], [rad * 0.78, 0], [rad * 0.96, rad * 0.45], [rad, rad * 0.62], [rad * 0.97, rad * 0.62], [rad * 0.9, rad * 0.3], [0.001, rad * 0.1]], TRS(cx, y, cz), 20, "#ffffff");
      near.torus(wickM, rad * 0.985, 0.014, TRS(cx, y + rad * 0.62, cz, 0, Math.PI / 2), "#c08a44");
      if (fill === "chili") heap(cx, y + rad * 0.5, cz, rad * 1.7, rad * 1.7, Math.round(rad * rad * 1500), 0.15, sd);
      else roundHeap(cx, y + rad * 0.56, cz, rad * 0.9, Math.round(rad * rad * 300), fill === "lime" ? ["#7ac83a", "#5ab02a", "#9ad84a"] : fill === "tomato" ? ["#e83a2a", "#d82a1a", "#f05a2a"] : ["#f4ecdc", "#e8dcc8", "#fff6ea"], fill === "garlic" ? 0.045 : 0.04, sd);
    };
    const ristra = (x: number, ytop: number, z: number, L: number, sd: number) => {
      const q = rng(sd), n = Math.round(L * 34), cone = new THREE.ConeGeometry(0.016, 0.11, 6);
      nearNC.rod(plain, V3(x, ytop + 0.06, z), V3(x, ytop - L - 0.05, z), 0.006, 4, "#c8a868");
      nearNC.add(new THREE.TorusGeometry(0.035, 0.008, 5, 12), plain, TRS(x, ytop + 0.08, z), "#c8a868");
      for (let i = 0; i < n; i++) {
        const v = i / n, a = i * 2.39996 + q() * 0.4, rr = 0.045 + 0.03 * Math.sin(Math.PI * v), yy = ytop - v * L;
        const dir = V3(Math.cos(a), -0.9, Math.sin(a)).normalize();
        const M = new THREE.Matrix4().compose(V3(x + Math.cos(a) * rr * 0.6 + dir.x * 0.04, yy - 0.03, z + Math.sin(a) * rr * 0.6 + dir.z * 0.04), new THREE.Quaternion().setFromUnitVectors(V3(0, 1, 0), dir.clone().negate()), V3(1, 1, 1));
        near.add(cone, gloss, M, ["#a8140e", "#c01a12", "#8e0c14", "#b8200e"][i % 4]);
      }
    };
    const geranium = (x: number, z: number, s: number, sd: number) => {
      const q = rng(sd);
      near.lathe(plain, [[0.001, 0], [0.13 * s, 0], [0.17 * s, 0.26 * s], [0.19 * s, 0.28 * s], [0.19 * s, 0.32 * s], [0.16 * s, 0.32 * s], [0.001, 0.3 * s]], TRS(x, 0.07, z), 16, "#c8643a");
      for (let i = 0; i < 9; i++) { const a = q() * TAU, d = q() * 0.12 * s; near.sph(plain, TRS(x + Math.cos(a) * d, 0.07 + 0.38 * s + q() * 0.08 * s, z + Math.sin(a) * d, 0, 0, 0, 0.1 * s), 10, ["#4e9a38", "#5fa83e", "#3f8a34"][i % 3]); }
      for (let i = 0; i < 7; i++) { const a = q() * TAU, d = q() * 0.13 * s; near.sph(plain, TRS(x + Math.cos(a) * d, 0.07 + 0.47 * s + q() * 0.06 * s, z + Math.sin(a) * d, 0, 0, 0, 0.045 * s), 8, q() < 0.7 ? "#e8304a" : "#ff6a7a"); }
    };
    let sd = 50;
    for (const s of [-1, 1] as const) for (const [z0, z1, ca, cb, cc] of STALLS[s]) {
      const zc = (z0 + z1) / 2, L = z0 - z1, xf = s * SX, xb = s * (HW + PAVE + 0.3), xm = (xf + xb) / 2, cw = Math.abs(xb - xf);
      // the counter: a painted plank box + a thick top board
      const front = hm("chStPlankM" + cc, { map: plankTex(cc), vertexColors: true });
      near.add(new THREE.BoxGeometry(cw, 0.88, L - 0.06), front, TRS(xm, 0.07 + 0.44, zc), "#ffffff");
      near.box(wood, xf - s * 0.05, 0.95, z0 - 0.02, xb + s * 0.02, 1.0, z1 + 0.02, "#a8764a");
      // corner posts + the back frame
      for (const zz of [z0 - 0.04, z1 + 0.04]) { near.box(wood, xf - 0.035, 0, zz - 0.035, xf + 0.035, 2.32, zz + 0.035, "#8a5a32"); near.box(wood, xb - 0.04, 0, zz - 0.04, xb + 0.04, 2.95, zz + 0.04, "#8a5a32"); }
      // the AWNING: a sloping striped canvas from the back (y 2.95) out over the street (y 2.3) + its scalloped valance
      const xo = s * (s < 0 ? 1.65 : 1.45), y0 = 2.95, y1 = 2.32, aw = new THREE.PlaneGeometry(1, 1, 1, 1);
      const awM = hm("chStAwnM" + ca + cb, { map: awningTex(ca, cb), side: THREE.DoubleSide });
      const ap = aw.getAttribute("position") as THREE.BufferAttribute;
      ap.setXYZ(0, xb, y0, z0 + 0.06); ap.setXYZ(1, xb, y0, z1 - 0.06); ap.setXYZ(2, xo, y1, z0 + 0.06); ap.setXYZ(3, xo, y1, z1 - 0.06);
      const auv = aw.getAttribute("uv") as THREE.BufferAttribute; auv.setXY(0, 0, 1); auv.setXY(1, L / 2.6, 1); auv.setXY(2, 0, 0); auv.setXY(3, L / 2.6, 0);
      aw.computeVertexNormals();
      near.add(aw, awM, undefined, "#ffffff");
      const vm = hm("chStValM" + ca + cb, { map: valTex(ca, cb), side: THREE.DoubleSide, alphaTest: 0.5 });
      const vg = new THREE.PlaneGeometry(L + 0.12, 0.24), vuv = vg.getAttribute("uv") as THREE.BufferAttribute;
      for (let i = 0; i < vuv.count; i++) vuv.setX(i, (vuv.getX(i) * (L + 0.12)) / 2.6);
      near.add(vg, vm, TRS(xo, y1 - 0.12, zc, Math.PI / 2), "#ffffff");
      near.rod(wood, V3(xo, y1 + 0.01, z0 + 0.06), V3(xo, y1 + 0.01, z1 - 0.06), 0.022, 6, "#7a4a2a");          // the front bar
      for (const zz of [z0 + 0.06, z1 - 0.06]) near.rod(wood, V3(xf, 2.3, zz), V3(xo, y1, zz), 0.02, 6, "#7a4a2a");   // brackets to the posts
      // GOODS: crates heaped with chilies, baskets (chilies, limes, tomatoes, garlic) + a back shelf of crates
      const nC = Math.max(2, Math.floor(L / 0.62)), top = 1.0;
      for (let i = 0; i < nC; i++) {
        const zz = z0 - 0.18 - (i + 0.5) * ((L - 0.36) / nC), k = (i + sd) % 5;
        if (k === 3) basket(xm - s * 0.1, top, zz, 0.2, sd * 7 + i, (["lime", "tomato", "garlic"] as const)[(i + sd) % 3]);
        else if (k === 1) basket(xm, top, zz, 0.22, sd * 7 + i, "chili");
        else crate(xm - s * 0.05, top, zz, 0.42, 0.42, 0.16, sd * 7 + i, k === 0 ? 0.05 : k === 2 ? 0.9 : 0.35, s * 0.18);
      }
      for (let i = 0; i < nC - 1; i++) { const zz = z0 - 0.4 - (i + 0.5) * ((L - 0.8) / (nC - 1)); near.box(wood, xb - s * 0.42, 1.3, zz - 0.2, xb + s * 0.01, 1.36, zz + 0.2, "#946238"); crate(xb - s * 0.2, 1.36, zz, 0.36, 0.34, 0.14, sd * 13 + i, 0.5); }
      // RISTRAS from the front bar (they hang at |x| >= 1.45, z <= -0.8: off the camera space)
      ristra(xo + s * 0.03, y1 - 0.2, z0 - 0.2, 0.75, sd * 3);
      if (L > 2.5) ristra(xo + s * 0.03, y1 - 0.2, z1 + 0.25, 0.6, sd * 3 + 1);
      if (L > 3.2) ristra(xo + s * 0.03, y1 - 0.2, zc - 0.1, 0.5, sd * 3 + 2);
      // crates stacked on the pavement in front of some stalls (low: below the counter line; never in the tumbleweed lane)
      if ((sd & 1) === 0 && z1 < -3.4) crate(s * (HW + 0.38), 0.07, z1 + 0.45, 0.42, 0.42, 0.24, sd * 17, 0.6);
      sd += 3;
    }
    // potted geraniums on the pavement at the alley mouths + the open corner by BEAN (low)
    for (const [x, z, sc] of [[-2.85, -0.7, 1.1], [-2.8, -5.0, 0.9], [-2.8, -9.2, 0.95], [-2.8, -13.2, 0.9], [2.85, 0.2, 1.0], [-2.9, 1.4, 1.0], [2.9, 1.6, 1.1]] as [number, number, number][]) geranium(x, z, sc, Math.round(-z * 100) + 700);
    // ================================================== THE HOUSES behind the stalls (the left row has ALLEYS for the sun)
    {
      const Lh = [[-1.4, -5.2, 7.6, 0], [-5.9, -9.4, 8.6, 1], [-10.1, -13.4, 7.2, 6], [-14.1, -17.6, 9.0, 4], [-18.3, -21.5, 7.8, 0]];
      const Rh = [[1.6, -2.4, 8.2, 4], [-2.4, -6.6, 7.0, 6], [-6.6, -11.2, 9.2, 0], [-11.2, -14.8, 7.6, 1], [-14.8, -19.0, 8.4, 5], [-19.0, -21.5, 7.4, 6], [5.6, 1.6, 7.8, 1], [10, 5.6, 8.6, 0]];
      for (const [z0, z1, h, st] of Lh) house(far, -BACK - 3, (z0 + z1) / 2, Math.PI / 2, z0 - z1, 6, h, st, 0.07);
      for (const [z0, z1, h, st] of Rh) house(far, BACK + 3, (z0 + z1) / 2, -Math.PI / 2, z0 - z1, 6, h, st, 0.07);
      // the near left corner (z -1.4 .. 9): a LOW garden wall (the low sun reaches BEAN's spot over it)
      near.box(hm("chStWall", { map: rep2(stoneHD("chStWallHD"), 1 / 3, 1 / 3), vertexColors: true }), -BACK - 0.3, 0, -1.2, -BACK + 0.05, 0.42, 9, "#ffffff");
    }
    // ================================================== PICTURE SIGNS on iron brackets (no words)
    {
      const sign = (kind: "pepper" | "cup" | "loaf", s: number, z: number, y: number) => {
        const x0 = s * BACK, x1 = s * (BACK - 0.95);
        near.rod(iron, V3(x0, y + 0.34, z), V3(x1, y + 0.34, z), 0.018, 6, "#2a2a32");
        near.rod(iron, V3(x0, y - 0.1, z), V3(x0 - s * 0.45, y + 0.34, z), 0.012, 5, "#2a2a32");
        for (const k of [0.25, 0.7]) nearNC.rod(iron, V3(x0 - s * k, y + 0.34, z), V3(x0 - s * k, y + 0.27, z), 0.006, 4, "#2a2a32");
        const m = hm("chStSignM" + kind, { map: picSignTex(kind), side: THREE.DoubleSide, alphaTest: 0.5 });
        near.add(new THREE.PlaneGeometry(0.82, 0.62), m, TRS((x0 + x1) / 2, y, z), "#ffffff");
      };
      sign("cup", 1, -9.2, 3.55); sign("loaf", 1, -15.5, 3.6); sign("pepper", -1, -12.0, 3.6); sign("pepper", 1, -4.6, 3.5);
    }
    // ================================================== BUNTING high across the street
    {
      const flagM = hm("chStFlagV", { vertexColors: true, side: THREE.DoubleSide }), FC = ["#e8303a", "#ffd23a", "#3a8ad8", "#58c07a", "#ff8a3a", "#f06aa8", "#fff4e0"];
      for (const [z, ya, yb, sag] of [[-14.2, 4.75, 5.0, 0.55], [-18.8, 5.3, 5.6, 0.6]] as [number, number, number, number][]) {
        const xa = -BACK - 0.05, xb = BACK + 0.05, N = 24, pts: THREE.Vector3[] = [];
        for (let i = 0; i <= N; i++) { const u = i / N; pts.push(V3(xa + (xb - xa) * u, ya + (yb - ya) * u - sag * 4 * u * (1 - u), z + 0.6 * Math.sin(u * Math.PI))); }
        nearNC.tube(plain, pts, 0.008, 40, "#f4ead8", 4);
        const curve = new THREE.CatmullRomCurve3(pts), n = Math.floor((xb - xa) / 0.4);
        for (let i = 1; i < n; i++) {
          const p = curve.getPointAt(i / n), tg = curve.getTangentAt(i / n), g = new THREE.BufferGeometry();
          const a = p.clone().addScaledVector(tg, -0.15), b = p.clone().addScaledVector(tg, 0.15), c = p.clone().add(V3(0, -0.34, 0.02));
          g.setAttribute("position", new THREE.Float32BufferAttribute([a.x, a.y, a.z, b.x, b.y, b.z, c.x, c.y, c.z], 3)); g.computeVertexNormals();
          near.add(g, flagM, undefined, FC[(i + Math.round(-z)) % FC.length]);
        }
      }
    }
    // ================================================== THE PLAZA: the fountain, the big shade tree, benches, lanterns, the town house
    {
      const st = hm("chStStone", { map: rep2(stoneHD("chStFountHD", ["#e8dcc4", "#dccfb4", "#f0e4cc", "#d4c6aa"], "#a89a82"), 1, 1), vertexColors: true });
      const { x, z } = FOUNT;
      near.lathe(st, [[0.001, 0], [1.75, 0], [1.8, 0.5], [1.62, 0.56], [1.55, 0.3], [0.001, 0.3]], TRS(x, 0, z), 40, "#ffffff");
      this.water = hm("chStWater", { color: "#9ac8f0", emissive: "#2a5a8a" });
      near.add(new THREE.CircleGeometry(1.56, 40), this.water, TRS(x, 0.44, z, 0, -Math.PI / 2), "#ffffff");
      near.lathe(st, [[0.001, 0], [0.32, 0], [0.22, 0.3], [0.16, 1.1], [0.2, 1.2], [0.001, 1.2]], TRS(x, 0.3, z), 20, "#ffffff");
      near.lathe(st, [[0.001, 0], [0.18, 0], [0.75, 0.22], [0.8, 0.3], [0.7, 0.3], [0.001, 0.12]], TRS(x, 1.5, z), 28, "#ffffff");
      near.lathe(st, [[0.001, 0], [0.12, 0], [0.08, 0.5], [0.3, 0.62], [0.3, 0.7], [0.001, 0.7]], TRS(x, 1.78, z), 18, "#ffffff");
      near.sph(hm("chStGold", { color: "#f2c24a", emissive: "#3a2800" }), TRS(x, 2.62, z, 0, 0, 0, 0.12), 12, "#ffffff");
      const wa = hp("chStArc", { color: "#d8f0ff", emissive: "#4a7aa8", shininess: 80 });
      for (let i = 0; i < 6; i++) { const a = (i / 6) * TAU + 0.3, pts: THREE.Vector3[] = []; for (let k = 0; k <= 12; k++) { const u = k / 12; pts.push(V3(x + Math.cos(a) * (0.25 + 1.0 * u), 2.45 + 0.35 * Math.sin(Math.PI * u * 0.8) - 1.9 * u * u, z + Math.sin(a) * (0.25 + 1.0 * u))); } nearNC.tube(wa, pts, 0.022, 20, "#ffffff", 5); }
      for (const [bx, bz, yaw] of [[-2.6, -24.5, Math.PI / 2], [7.0, -31.0, -Math.PI / 2], [-4.2, -33.2, 0]] as [number, number, number][]) {
        const M = TRS(bx, 0, bz, yaw);
        for (const k of [-0.65, 0.65]) near.add(new THREE.BoxGeometry(0.08, 0.42, 0.42).translate(k, 0.21, 0), iron, M, "#2a3a32");
        for (let k = 0; k < 3; k++) near.add(new THREE.BoxGeometry(1.6, 0.04, 0.1).translate(0, 0.44, -0.14 + k * 0.14), wood, M, "#b8824a");
        for (let k = 0; k < 2; k++) near.add(new THREE.BoxGeometry(1.6, 0.1, 0.035).translate(0, 0.62 + k * 0.14, -0.22), wood, M, "#b8824a");
      }
      for (const [lx, lz] of [[-2.9, -21.8], [2.9, -21.8], [-8.4, -33.6], [8.4, -33.6]] as [number, number][]) {
        near.cyl(iron, 0.12, 0.16, 0.3, 10, TRS(lx, 0.15, lz), "#2a3a32"); near.cyl(iron, 0.045, 0.06, 3.1, 8, TRS(lx, 1.7, lz), "#2f4a3a");
        near.add(new THREE.CylinderGeometry(0.17, 0.11, 0.38, 6), hm("chStLampGl", { color: "#ffe8b0", emissive: "#6a4a1a" }), TRS(lx, 3.45, lz), "#ffffff");
        near.add(new THREE.ConeGeometry(0.24, 0.22, 6), iron, TRS(lx, 3.76, lz), "#2a3a32");
      }
      addVeg(veg, "round", TREE.x, -0.1, TREE.z, 9.0, 3311, 0);
      addVeg(veg, "fat", 9.8, -0.1, -24.5, 7.4, 3312, 0);
      addVeg(veg, "bush", -9.6, 0, -32.8, 1.4, 3313, 0); addVeg(veg, "bush", 9.8, 0, -33.0, 1.2, 3314, 0);
      for (const [px, pz] of [[-3.3, -21.2], [3.3, -21.2]] as [number, number][]) { near.add(new THREE.BoxGeometry(0.9, 0.55, 0.9), st, TRS(px, 0.275, pz), "#ffffff"); addVeg(veg, "bush", px, 0.5, pz, 1.0, Math.round(px * 100) + 900, 0); }
      // the plaza's side houses (facing the square) + the dome tower at its right corner (the skyline, clear of the watermark)
      for (const [hx, hz, w, h, st] of [[-12.6, -24.4, 7.4, 8.2, 0], [-12.9, -31.0, 5.6, 9.4, 4], [12.8, -24.0, 6.4, 7.4, 1], [13.1, -30.2, 5.8, 8.8, 0]] as [number, number, number, number, number][])
        house(far, hx, hz, hx < 0 ? Math.PI / 2 : -Math.PI / 2, w, 8, h, st, 0);
      const T = hm("chStTower", { color: "#ecdcb8" }), dome = hm("chStDome", { color: "#4a8a8a" }), gold = hm("chStGold", { color: "#f2c24a", emissive: "#3a2800" });
      const tx = 12.2, tz = -36.5;
      far.add(new THREE.BoxGeometry(4.2, 17, 4.2).translate(0, 8.5, 0), T, TRS(tx, 0, tz));
      far.add(new THREE.BoxGeometry(4.6, 0.5, 4.6).translate(0, 17.2, 0), hm("chStTrim", { color: "#fbf3e0" }), TRS(tx, 0, tz));
      far.add(new THREE.CylinderGeometry(1.9, 2.1, 3.2, 16).translate(0, 19, 0), T, TRS(tx, 0, tz));
      far.add(new THREE.SphereGeometry(2.0, 20, 12, 0, TAU, 0, Math.PI / 2).translate(0, 20.6, 0), dome, TRS(tx, 0, tz));
      far.add(new THREE.SphereGeometry(0.4, 10, 8).translate(0, 23.0, 0), gold, TRS(tx, 0, tz));
      far.add(new THREE.ConeGeometry(0.16, 1.3, 8).translate(0, 24.0, 0), gold, TRS(tx, 0, tz));
      for (let k = 0; k < 4; k++) far.add(new THREE.BoxGeometry(1.0, 2.0, 0.2).translate(0, 13, 2.12), hm("chStTowWin", { color: "#5a4a6a" }), TRS(tx, 0, tz, (k * Math.PI) / 2));
      // THE VIEW: the plaza ends at a stone BALUSTRADE over the valley (sky + far blue hills behind BEAN's head: calm, readable)
      const bal = hm("chStBal", { map: rep2(stoneHD("chStBalHD", ["#f0e4cc", "#e8dac0", "#f6ead4", "#e0d2b8"], "#b8a88e"), 0.5, 0.5), vertexColors: true });
      near.box(bal, -11, 0, VIEW_Z - 0.3, 11, 0.22, VIEW_Z + 0.3, "#ffffff");
      near.box(bal, -11, 0.86, VIEW_Z - 0.26, 11, 1.0, VIEW_Z + 0.26, "#ffffff");
      for (let i = 0; i <= 52; i++) near.lathe(bal, [[0.001, 0], [0.09, 0], [0.06, 0.12], [0.1, 0.32], [0.05, 0.56], [0.08, 0.64], [0.001, 0.64]], TRS(-10.6 + i * 0.41, 0.22, VIEW_Z), 10, "#ffffff");
      for (const px of [-11, -5.5, 0, 5.5, 11]) near.box(bal, px - 0.24, 0, VIEW_Z - 0.32, px + 0.24, 1.12, VIEW_Z + 0.32, "#ffffff");
      // the hillside beyond: falls away from the balustrade, then rolling gold-green hills + far blue mountains
      const xs = [-900, -500, -300, -200, -140, -100, -70, -50, -36, -26, -18, -12, -8, -4, 0, 4, 8, 12, 18, 26, 36, 50, 70, 100, 140, 200, 300, 500, 900];
      const zs: number[] = []; for (let z = VIEW_Z - 0.2; z > -2400; z -= Math.max(1.5, (VIEW_Z - z) * 0.12)) zs.push(z);
      const hill = (x: number, z: number) => { const d = VIEW_Z - z; return -Math.min(1, d / 12) * 26 - 4 + 14 * Math.sin(x / 70 + 0.5) * Math.min(1, d / 120) + 9 * Math.sin(x / 31 - z / 57) * Math.min(1, d / 200) + Math.max(0, d - 500) * 0.06 * (1 + 0.6 * Math.sin(x / 140 + 1.3)) + 40 * Math.max(0, Math.sin(x / 190 + 2)) * Math.min(1, Math.max(0, (d - 900) / 600)); };
      const c1 = new THREE.Color("#c8b45a"), c2 = new THREE.Color("#7aa05a"), c3 = new THREE.Color("#8a9ac8");
      const gHill = heightGrid(xs, zs, hill, (x, z, _y, c) => { const d = VIEW_Z - z; c.copy(c1).lerp(c2, 0.5 + 0.5 * Math.sin(x / 23 + z / 31)).lerp(c3, Math.min(1, d / 1400)); }, 6);
      const hmesh = new THREE.Mesh(gHill, hm("chStHills", { vertexColors: true })); hmesh.receiveShadow = false; R.add(hmesh);
      // cypress-like trees + little farm houses dotted on the near hills (cartoon, sharp)
      const q2 = rng(3377);
      for (let i = 0; i < 40; i++) { const x = (q2() - 0.5) * 420, z = VIEW_Z - 60 - q2() * 380; addVeg(veg, q2() < 0.5 ? "tall" : "round", x, hill(x, z) - 0.5, z, 8 + 6 * q2(), 3400 + i, 2); }
      for (let i = 0; i < 9; i++) { const x = (q2() - 0.5) * 300, z = VIEW_Z - 90 - q2() * 260; house(far, x, z, q2() * 3, 8, 7, 5 + 2 * q2(), Math.floor(q2() * 8), hill(x, z) - 0.3); }
    }
    near.build(R, true); nearNC.build(R, false); far.build(R, true); veg.build(R, true);
    // ================================================== CLOUDS (painted billboards, NOINK): golden + hot pop-art (peak)
    {
      const HOT = { lit: "#fff07a", mid: "#ff8a5a", shade: "#b84aa8" };
      const mk = (pal: typeof CLOUD_GOLD, list: THREE.Mesh[], s0: number, n: number, elMax: number) => {
        const q = rng(s0);
        for (let i = 0; i < n; i++) {
          const az = -0.5 + (1.0 * (i + q() * 0.8)) / n, d = 2300 + 500 * q(), el = (2.5 + (elMax - 2.5) * q() * q()) * (Math.PI / 180), w = 360 + 360 * q();
          const m = new THREE.Mesh(new THREE.PlaneGeometry(1, 0.5), new THREE.MeshBasicMaterial({ map: cloudHD((s0 % 97) + i, pal), transparent: true, depthWrite: false, fog: false }));
          m.position.set(Math.sin(az) * d * Math.cos(el), d * Math.sin(el) + 0.12 * w, -Math.cos(az) * d * Math.cos(el)); m.rotation.y = -az; m.scale.set(q() < 0.5 ? -w : w, w, 1);
          m.layers.set(NOINK); m.frustumCulled = false; m.renderOrder = 1; R.add(m); list.push(m);
        }
      };
      mk(CLOUD_GOLD, this.gold, 61, 9, 8);
      mk(HOT, this.hot, 67, 8, 7);
    }
    // the PEAK's pop-art SUNBURST: far behind the town (its rays fan out over the rooftops behind the meme head)
    this.burst = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), new THREE.MeshBasicMaterial({ map: burstTex(), transparent: true, depthWrite: false, fog: false, color: new THREE.Color(1.1, 1.0, 0.92) }));
    this.burst.position.set(6, 16, -330); this.burst.scale.set(600, 600, 1); this.burst.layers.set(NOINK); this.burst.renderOrder = 0; this.burst.visible = false; R.add(this.burst);
    this.root.traverse((o) => { o.frustumCulled = false; });
  }
  update(id: number, _t: number, _f: number) {
    const peak = SHOTS[id - 1].look === "peak";
    for (const m of this.gold) m.visible = !peak;
    for (const m of this.hot) m.visible = peak;
    this.burst.visible = peak;
    if (peak) { this.water.color.set("#c88ae0"); this.water.emissive.set("#5a1a6a"); } else { this.water.color.set("#9ac8f0"); this.water.emissive.set("#2a5a8a"); }
  }
}
