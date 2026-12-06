// OWNER: agent b (interior). THE SENSOR CROWD (eye; shot 5): ~2000 tiny light-sensor beans standing on the stadium TIERS (TIER_Y0 + k
// TIER_DY, two staggered rows per ledge near RET_Z), each holding up a little light-catching DISH toward the pupil. ONE InstancedMesh of
// cut-out cards (an 8-cell Canvas2D atlas: RODS = slim violet beans with a small dish; CONES = round red / green / blue beans with a
// bigger dish), NOINK (the drawings carry their own ink: no outline soup at distance), lit by the look (Lambert) + a small self-glow.
// Each bean its own slow idle (a dish rock + a bob on eyeAt.dph + its seed: never a strobe). NONE inside THE PATCH (OPTIC_L, PATCH_R +
// a margin: the empty circle is obvious), none on the HERO_SENSORS slots (cast draws those 3 big), none on the service catwalk.
// The FOVEA (left of the patch) is cone-dense, the periphery rod-dense.
import * as THREE from "three";
import { ctex } from "../bridge/paint";
import { NOINK } from "../bridge/ink";
import { V3, EYE, OPTIC_L, PATCH_R, TIER_Y0, TIER_DY, LEDGE_Y, BS_PAL, eyeAt } from "./story";
import { retWallZ, ledgeOpen, TIER_N, TIER_X0, TIER_X1 } from "./sets_layout";


const CELLS = 8, CW = 160, CH = 256;
const INK = "#241726";
type G = CanvasRenderingContext2D;
const ell = (g: G, x: number, y: number, rx: number, ry: number, fill: string, lw = 0, rot = 0) => {
  g.beginPath(); g.ellipse(x, y, rx, ry, rot, 0, Math.PI * 2); g.fillStyle = fill; g.fill(); if (lw) { g.lineWidth = lw; g.strokeStyle = INK; g.stroke(); }
};
/** one sensor bean in a cell (x0 = the cell's left) */
const bean = (g: G, x0: number, kind: "rod" | "cone", col: string, v: number) => {
  const cx = x0 + CW / 2, lw = 7;
  const rod = kind === "rod";
  const bw = rod ? 30 : 44, top = rod ? 104 : 128, bot = 246;
  const tilt = v ? -0.28 : 0.18;
  // the dish stick (held up in both hands)
  const sx = cx + (v ? -10 : 8), dishY = rod ? 40 : 46;
  g.lineCap = "round";
  g.strokeStyle = INK; g.lineWidth = 12; g.beginPath(); g.moveTo(cx, top + 40); g.lineTo(sx, dishY + 14); g.stroke();
  g.strokeStyle = "#c8b8a0"; g.lineWidth = 5; g.beginPath(); g.moveTo(cx, top + 40); g.lineTo(sx, dishY + 14); g.stroke();
  // the DISH (a light-catching bowl, tilted toward the pupil)
  const dr = rod ? 38 : 54;
  ell(g, sx, dishY, dr, dr * 0.42, BS_PAL.dish, lw, tilt);
  ell(g, sx + 2, dishY - 3, dr * 0.7, dr * 0.25, "#fff8d8", 0, tilt);
  ell(g, sx, dishY - 1, 7, 7, "#ffd84a", 4);
  // the body (a bean)
  g.beginPath(); g.ellipse(cx, (top + bot) / 2, bw, (bot - top) / 2, 0, 0, Math.PI * 2); g.fillStyle = col; g.fill(); g.lineWidth = lw; g.strokeStyle = INK; g.stroke();
  // a soft shade on the right
  g.save(); g.clip(); g.fillStyle = "rgba(40,20,60,0.22)"; g.beginPath(); g.ellipse(cx + bw * 0.9, (top + bot) / 2 + 10, bw * 0.6, (bot - top) / 2, 0, 0, Math.PI * 2); g.fill(); g.restore();
  g.beginPath(); g.ellipse(cx, (top + bot) / 2, bw, (bot - top) / 2, 0, 0, Math.PI * 2); g.lineWidth = lw; g.strokeStyle = INK; g.stroke();
  // the arms up to the stick
  for (const sd of [-1, 1]) {
    g.strokeStyle = INK; g.lineWidth = 11; g.beginPath(); g.moveTo(cx + sd * bw * 0.85, top + 50); g.quadraticCurveTo(cx + sd * bw * 1.2, top + 20, cx + sd * 4, top + 38); g.stroke();
    g.strokeStyle = col; g.lineWidth = 5; g.stroke();
  }
  // the face: two big eyes looking up at the dish + a smile
  const fy = top + (rod ? 58 : 62), ex = rod ? 10 : 15;
  for (const sd of [-1, 1]) { ell(g, cx + sd * ex, fy, rod ? 8 : 10, rod ? 10 : 12, "#ffffff", 3.5); ell(g, cx + sd * ex + (v ? -2 : 2), fy - 4, 4.5, 5, INK); }
  g.strokeStyle = INK; g.lineWidth = 4; g.beginPath(); g.arc(cx, fy + 14, 9, 0.2, Math.PI - 0.2); g.stroke();
  if (!rod) { ell(g, cx - ex - 8, fy + 14, 6, 4, "rgba(255,120,140,0.55)"); ell(g, cx + ex + 8, fy + 14, 6, 4, "rgba(255,120,140,0.55)"); }
};
const atlas = () => {
  const t = ctex("bs_crowd_atlas", CELLS * CW, CH, (g) => {
    const K: ["rod" | "cone", string][] = [["rod", BS_PAL.rod], ["rod", "#9a7ae8"], ["cone", BS_PAL.coneR], ["cone", BS_PAL.coneR], ["cone", BS_PAL.coneG], ["cone", BS_PAL.coneG], ["cone", BS_PAL.coneB], ["cone", BS_PAL.coneB]];
    K.forEach(([k, c], i) => bean(g, i * CW, k, c, i % 2));
  });
  t.wrapS = t.wrapT = THREE.ClampToEdgeWrapping; t.generateMipmaps = true; t.minFilter = THREE.LinearMipmapLinearFilter;
  return t;
};

const hs = (a: number, b: number) => { const s = Math.sin(a * 127.1 + b * 311.7) * 43758.5453; return s - Math.floor(s); };
type Slot = { x: number; y: number; z: number; cell: number; s: number; ph: number };

export class Crowd {
  mesh: THREE.InstancedMesh;
  private slots: Slot[] = [];
  private m4 = new THREE.Matrix4(); private q = new THREE.Quaternion(); private e = new THREE.Euler(); private p = new THREE.Vector3(); private sc = new THREE.Vector3();
  constructor(heroes: V3[]) {
    const ox = OPTIC_L[0], oy = OPTIC_L[1];
    // (cam pass) ON sets' curved ledges: same test (ledgeOpen) + the wall's curve (retWallZ), the two staggered rows inside the TIER_D deep
    // ledge (back row against the wall, front row at the lip); both rows stand ON the ledge top
    for (let k = 0; k < TIER_N; k++) for (let row = 0; row < 2; row++) {
      const y = TIER_Y0 + k * TIER_DY, step = 0.135;
      for (let i = 0; ; i++) {
        const x = TIER_X0 + 0.1 + i * step + (row ? step / 2 : 0) + (hs(i, k * 2 + row) - 0.5) * 0.03;
        if (x > TIER_X1 - 0.1) break;
        if (!ledgeOpen(x, k)) continue;                                                           // THE PATCH ring + the catwalk: bare
        const z = retWallZ(x, y) + (row ? 0.05 : 0.12);
        if (Math.hypot(x - ox, y + 0.13 - oy) < PATCH_R + 0.16) continue;                       // THE PATCH: bare
        if (heroes.some((h) => Math.hypot(h[0] - EYE[0] - x, h[1] - y) < 0.24 && Math.abs(h[1] - y) < 0.2)) continue; // the hero slots
        if (Math.abs(y - LEDGE_Y) < 0.2 && x > ox - 1.5 && x < ox + 1.5) continue;              // the fixer's catwalk
        if (x > 0.3 && x < 1.3 && y > 3.45 && y < 4.0) continue;                                 // (QA fix B13) the watermark corner of C5spot: bare
        const fov = Math.exp(-((x + 0.6) ** 2 + (y - 2.5) ** 2) / 4);                            // the fovea: cone-dense
        const r = hs(i * 3.1, k + row * 7);
        const cone = r < 0.35 + 0.55 * fov;
        const cell = cone ? 2 + Math.floor(hs(i, k * 5 + row) * 6) : Math.floor(hs(i * 7, k) * 2);
        this.slots.push({ x, y, z, cell, s: (cone ? 0.92 : 1.0) * (0.92 + 0.16 * hs(i, k * 11)), ph: hs(i * 13, k * 3 + row) });
      }
    }
    const geo = new THREE.PlaneGeometry(0.17, 0.272); geo.translate(0, 0.136, 0);
    const cells = new Float32Array(this.slots.length); this.slots.forEach((s, i) => (cells[i] = s.cell));
    geo.setAttribute("aCell", new THREE.InstancedBufferAttribute(cells, 1));
    const map = atlas();
    const mat = new THREE.MeshLambertMaterial({ map, alphaTest: 0.5, side: THREE.DoubleSide });
    mat.onBeforeCompile = (sh) => {
      sh.vertexShader = sh.vertexShader.replace("#include <common>", "#include <common>\nattribute float aCell;").replace("#include <uv_vertex>", `#include <uv_vertex>\nvMapUv.x = (vMapUv.x + aCell) / ${CELLS.toFixed(1)};`);
      sh.fragmentShader = sh.fragmentShader.replace("#include <emissivemap_fragment>", "#include <emissivemap_fragment>\ntotalEmissiveRadiance += diffuseColor.rgb * 0.38;");
    };
    mat.customProgramCacheKey = () => "bsCrowd";
    this.mesh = new THREE.InstancedMesh(geo, mat, this.slots.length);
    this.mesh.frustumCulled = false; this.mesh.layers.set(NOINK); this.mesh.castShadow = false; this.mesh.receiveShadow = false;
    this.update(5, 400 / 30);
  }
  update(id: number, t: number) {
    const ph = eyeAt(id, t).dph;
    this.slots.forEach((s, i) => {
      const a = Math.PI * 2 * (ph * (0.8 + 0.4 * s.ph) + s.ph);
      this.p.set(EYE[0] + s.x, EYE[1] + s.y + 0.006 * Math.max(0, Math.sin(a * 1.3)), EYE[2] + s.z);
      // face the cameras' side (+z) with a slight yaw toward the centre of the stadium
      this.e.set(0, -0.18 * Math.tanh((s.x - 0.8) / 3), 0.06 * Math.sin(a));
      this.q.setFromEuler(this.e); this.sc.set(s.s, s.s, s.s);
      this.m4.compose(this.p, this.q, this.sc); this.mesh.setMatrixAt(i, this.m4);
    });
    this.mesh.instanceMatrix.needsUpdate = true;
  }
}
