// OWNER: agent b (interior). THE AIR CROWD of the head house (shot 4): fluffy white-blue CLOUD BEANS (~0.22 m), ONE InstancedMesh of
// cut-out cards (an 8-cell Canvas2D atlas: 0/1 a plain bean marching (two leg drawings), 2/3 a MUSICAL bean tiptoeing (a note on its head,
// sneaky side-eyes, "shh" finger), 4 a squashed grumpy bean (the pile), 5 a bean BANGING (fists up, shouting), 6 a MUSIC NOTE (what a
// bean becomes outside the nostrils), 7 a puffed bean pressed in the cheek). NOINK (the drawings carry their own ink), Lambert + a
// self-glow. Facing the cameras (+z), mirrored to face their way.
//   THE STREAM (STREAM_N beans, one every SPAWN frames' worth of path): out of the bellows, up LUNG_PATH + NOSE_PATH (a little behind the
//     paths' plane, so they pass BEHIND the singer), a note on their heads after the voice box, tiptoeing through the trapdoor, along the
//     corridor, out of the two nostril doors (alternating) where each shrinks into a NOTE that drifts up-right toward OUT_NOSE and fades.
//     From the CLAMP (365) the beans still inside JAM: each walks on until it reaches its queue slot behind the doors (rank order: never a
//     jump), the ones already outside drift on.
//   THE PILE (PILE_N slots behind the nostril doors, filled in a FIXED order as houseAt.pile grows: only grows), squashed + grumpy; the
//     front ones BANG (frame pairs 400-440). THE CHEEK (CHEEK_N slots inside the balloon, in order with houseAt.cheek: only grows). THE
//     SQUASH (SQ_N beans sliding down onto the singer's head 488-500, behind his card).
import * as THREE from "three";
import { ctex } from "../bridge/paint";
import { NOINK } from "../bridge/ink";
import { V3, HEAD, FPS, LUNG_PATH, NOSE_PATH, NOSTRIL_L, NOSTRIL_DZ, OUT_NOSE, VOX_L, HM_PAL, houseAt, along3, polyLen3, smooth, clamp01 } from "./story";

const CELLS = 8, CW = 160, CH = 256, INK = "#241726";
type G = CanvasRenderingContext2D;
const ell = (g: G, x: number, y: number, rx: number, ry: number, fill: string, lw = 0, rot = 0) => {
  g.beginPath(); g.ellipse(x, y, rx, ry, rot, 0, Math.PI * 2); g.fillStyle = fill; g.fill(); if (lw) { g.lineWidth = lw; g.strokeStyle = INK; g.stroke(); }
};
/** a fluffy cloud body: the union of bumps (ink only on the outer silhouette) */
const cloud = (g: G, cx: number, cy: number, rx: number, ry: number, lw = 7) => {
  const B: [number, number, number][] = [[0, 0, 1]];
  for (let i = 0; i < 9; i++) { const a = (i / 9) * Math.PI * 2 + 0.3; B.push([Math.cos(a) * 0.78, Math.sin(a) * 0.8, 0.36]); }
  const draw = (extra: number, fill: string) => {
    g.fillStyle = fill;
    for (const [x, y, r] of B) { g.beginPath(); g.ellipse(cx + x * rx, cy + y * ry, r * rx + extra, r * ry + extra, 0, 0, Math.PI * 2); g.fill(); }
  };
  draw(lw, INK); draw(0, HM_PAL.air);
  g.save(); g.beginPath(); for (const [x, y, r] of B) g.ellipse(cx + x * rx, cy + y * ry, r * rx, r * ry, 0, 0, Math.PI * 2); g.clip();
  g.fillStyle = "rgba(140,170,220,0.42)"; g.beginPath(); g.ellipse(cx + rx * 0.85, cy + ry * 0.35, rx * 0.75, ry * 0.95, 0, 0, Math.PI * 2); g.fill();
  g.fillStyle = "rgba(255,255,255,0.9)"; g.beginPath(); g.ellipse(cx - rx * 0.4, cy - ry * 0.55, rx * 0.3, ry * 0.16, -0.4, 0, Math.PI * 2); g.fill();
  g.restore();
};
const legs = (g: G, cx: number, y: number, k: 0 | 1, tip = false) => {
  g.lineCap = "round";
  for (const s of [-1, 1]) {
    const sw = (k ? -s : s) * 12, x = cx + s * 16;
    g.strokeStyle = INK; g.lineWidth = 12; g.beginPath(); g.moveTo(x, y - 18); g.lineTo(x + sw, y + (tip ? 4 : 10)); g.stroke();
    g.strokeStyle = HM_PAL.airDk; g.lineWidth = 6; g.stroke();
    if (tip) ell(g, x + sw, y + 8, 6, 8, HM_PAL.airDk, 4); else ell(g, x + sw + 6, y + 13, 12, 7, HM_PAL.airDk, 4);
  }
};
const noteGlyph = (g: G, x: number, y: number, s: number, fill: string, rim = "#fff4dc") => {
  // a chunky eighth note (head bottom-left, stem up, a flag): rim pass then fill pass
  for (const [lw, col] of [[10 * s, rim], [0, fill]] as [number, string][]) {
    g.fillStyle = col; g.strokeStyle = col; g.lineCap = "round"; g.lineJoin = "round";
    g.save(); g.translate(x, y); g.rotate(-0.35); g.beginPath(); g.ellipse(0, 0, 20 * s + lw / 2, 14 * s + lw / 2, 0, 0, Math.PI * 2); g.fill(); g.restore();
    g.lineWidth = 9 * s + lw; g.beginPath(); g.moveTo(x + 16 * s, y - 4 * s); g.lineTo(x + 16 * s, y - 92 * s); g.stroke();
    g.lineWidth = 10 * s + lw; g.beginPath(); g.moveTo(x + 16 * s, y - 90 * s); g.quadraticCurveTo(x + 50 * s, y - 70 * s, x + 44 * s, y - 34 * s); g.stroke();
  }
};
const face = (g: G, cx: number, y: number, kind: "happy" | "sneak" | "grumpy" | "shout" | "puff") => {
  if (kind === "sneak") {
    for (const s of [-1, 1]) { ell(g, cx + s * 13, y, 9, 8, "#ffffff", 3); ell(g, cx + s * 13 + 4, y + 1, 4.5, 5, INK); }
    g.strokeStyle = INK; g.lineWidth = 4; g.beginPath(); g.moveTo(cx - 6, y + 18); g.quadraticCurveTo(cx + 2, y + 22, cx + 9, y + 16); g.stroke();
    return;
  }
  if (kind === "grumpy") {
    for (const s of [-1, 1]) { ell(g, cx + s * 13, y + 2, 4.5, 4.5, INK); g.strokeStyle = INK; g.lineWidth = 4.5; g.beginPath(); g.moveTo(cx + s * 22, y - 12); g.lineTo(cx + s * 6, y - 5); g.stroke(); }
    g.lineWidth = 4; g.beginPath(); g.moveTo(cx - 10, y + 18); g.quadraticCurveTo(cx, y + 11, cx + 10, y + 18); g.stroke();
    return;
  }
  if (kind === "shout") {
    for (const s of [-1, 1]) { ell(g, cx + s * 13, y, 5, 5, INK); g.strokeStyle = INK; g.lineWidth = 4.5; g.beginPath(); g.moveTo(cx + s * 22, y - 13); g.lineTo(cx + s * 6, y - 6); g.stroke(); }
    ell(g, cx, y + 20, 10, 9, "#6a2a3a", 3.5);
    return;
  }
  if (kind === "puff") {
    for (const s of [-1, 1]) { g.strokeStyle = INK; g.lineWidth = 4.5; g.beginPath(); g.moveTo(cx + s * 20, y - 4); g.lineTo(cx + s * 8, y); g.lineTo(cx + s * 20, y + 4); g.stroke(); }
    ell(g, cx - 26, y + 14, 9, 6, "rgba(255,120,150,0.7)"); ell(g, cx + 26, y + 14, 9, 6, "rgba(255,120,150,0.7)");
    ell(g, cx, y + 18, 5, 4, INK);
    return;
  }
  for (const s of [-1, 1]) ell(g, cx + s * 13, y, 5, 6, INK);
  ell(g, cx - 24, y + 12, 7, 4.5, "rgba(255,140,170,0.55)"); ell(g, cx + 24, y + 12, 7, 4.5, "rgba(255,140,170,0.55)");
  g.strokeStyle = INK; g.lineWidth = 4; g.beginPath(); g.arc(cx, y + 10, 8, 0.25, Math.PI - 0.25); g.stroke();
};
const atlas = () => {
  const t = ctex("hm_air_atlas", CELLS * CW, CH, (g) => {
    for (let c = 0; c < CELLS; c++) {
      const x0 = c * CW, cx = x0 + CW / 2;
      if (c === 6) { noteGlyph(g, cx - 18, 196, 1.25, HM_PAL.note); continue; }
      if (c === 0 || c === 1) { legs(g, cx, 228, c as 0 | 1); cloud(g, cx, 160, 50, 62); face(g, cx + 6, 140, "happy"); }
      if (c === 2 || c === 3) {
        legs(g, cx - 4, 232, (c - 2) as 0 | 1, true); cloud(g, cx, 156, 48, 60); face(g, cx + 4, 136, "sneak");
        noteGlyph(g, cx - 10, 96, 0.55, HM_PAL.note);                                         // the note on its head: turned musical
        g.lineCap = "round"; g.strokeStyle = INK; g.lineWidth = 11; g.beginPath(); g.moveTo(cx + 34, 178); g.quadraticCurveTo(cx + 30, 160, cx + 14, 154); g.stroke();
        g.strokeStyle = HM_PAL.air; g.lineWidth = 5; g.stroke();                               // the "shh" finger to its mouth
      }
      if (c === 4) { cloud(g, cx, 190, 62, 46); face(g, cx, 182, "grumpy"); }
      if (c === 5) {
        for (const s of [-1, 1]) { g.lineCap = "round"; g.strokeStyle = INK; g.lineWidth = 12; g.beginPath(); g.moveTo(cx + s * 36, 150); g.lineTo(cx + s * 52, 92); g.stroke(); g.strokeStyle = HM_PAL.air; g.lineWidth = 6; g.stroke(); ell(g, cx + s * 54, 86, 14, 13, HM_PAL.air, 5); }
        legs(g, cx, 230, 0); cloud(g, cx, 166, 50, 58); face(g, cx, 150, "shout");
      }
      if (c === 7) { cloud(g, cx, 170, 64, 64); face(g, cx, 160, "puff"); }
    }
  });
  t.wrapS = t.wrapT = THREE.ClampToEdgeWrapping; t.generateMipmaps = true; t.minFilter = THREE.LinearMipmapLinearFilter;
  return t;
};

const hs = (a: number, b: number) => { const s = Math.sin(a * 127.1 + b * 311.7) * 43758.5453; return s - Math.floor(s); };
const PATH: V3[] = [...LUNG_PATH, ...NOSE_PATH], PL = polyLen3(PATH);
/** the air's speed along the path (m per frame of flow) and the spacing (m) */
const SPEED = 0.065, GAP = 0.33, QGAP = 0.17;
export const STREAM_N = 30, PILE_N = 28, CHEEK_N = 10, SQ_N = 7;
/** metres along PATH where the voice box (the note hat) and the nostril exit are */
const S_VOX = polyLen3(LUNG_PATH) + 0.25, S_EXIT = PL, OUT_LEN = 1.6;
const NOS: V3 = [HEAD[0] + NOSTRIL_L[0], HEAD[1] + NOSTRIL_L[1], HEAD[2] + NOSTRIL_L[2]];
/** the flow integral (frames of full-speed marching): 30 frames already marched at the cut (251), then the bellows' ramp */
const flowF = (f: number) => { if (f < 251) return 30; const u = Math.min(1, (f - 251) / 11); return 30 + 11 * (u * u * u - (u * u * u * u) / 2) + Math.max(0, f - 262); };
/** bean i's distance along the path (m) at frame f: unclamped (marching) */
const sU = (i: number, f: number) => SPEED * flowF(f) - i * GAP;
const sAt = (i: number, f: number) => {
  const s = sU(i, f);
  if (f < 365) return s;
  const s365 = sU(i, 365);
  if (s365 >= S_EXIT) return s;                                    // already out: drifts on as a note
  // the jam: rank among the beans still inside at the clamp (i is ordered front -> back)
  const first = Math.ceil((SPEED * flowF(365) - S_EXIT) / GAP + 1e-6), rank = i - Math.max(0, first);
  return Math.min(s, S_EXIT - 0.08 - rank * QGAP);
};

export class AirCrowd {
  mesh: THREE.InstancedMesh;
  private cell: THREE.InstancedBufferAttribute;
  private m4 = new THREE.Matrix4(); private q = new THREE.Quaternion(); private e = new THREE.Euler(); private p = new THREE.Vector3(); private sc = new THREE.Vector3();
  private n = STREAM_N + PILE_N + CHEEK_N + SQ_N;
  private pile: V3[] = []; private cheek: V3[] = []; private sq: V3[] = [];
  constructor() {
    const geo = new THREE.PlaneGeometry(0.172, 0.275); geo.translate(0, 0.1375, 0); // 1.25x (QA B12: the beans read at phone size)
    this.cell = new THREE.InstancedBufferAttribute(new Float32Array(this.n), 1); this.cell.setUsage(THREE.DynamicDrawUsage);
    geo.setAttribute("aCell", this.cell);
    const mat = new THREE.MeshLambertMaterial({ map: atlas(), alphaTest: 0.5, side: THREE.DoubleSide });
    mat.onBeforeCompile = (sh) => {
      sh.vertexShader = sh.vertexShader.replace("#include <common>", "#include <common>\nattribute float aCell;").replace("#include <uv_vertex>", `#include <uv_vertex>\nvMapUv.x = (vMapUv.x + aCell) / ${CELLS.toFixed(1)};`);
      sh.fragmentShader = sh.fragmentShader.replace("#include <emissivemap_fragment>", "#include <emissivemap_fragment>\ntotalEmissiveRadiance += diffuseColor.rgb * 0.45;");
    };
    mat.customProgramCacheKey = () => "hmAirCrowd";
    this.mesh = new THREE.InstancedMesh(geo, mat, this.n);
    this.mesh.frustumCulled = false; this.mesh.layers.set(NOINK); this.mesh.castShadow = false; this.mesh.receiveShadow = false;
    // THE PILE slots behind the nostril doors: a heap, filled bottom-front first (a FIXED order)
    for (let k = 0; k < PILE_N; k++) {
      const row = k % 2 ? 1 : 0, col = Math.floor(k / 4), dep = Math.floor(k / 2) % 2;
      this.pile.push([NOS[0] - 0.08 - col * 0.085 + 0.02 * hs(k, 1), NOS[1] - 0.06 + row * 0.15 + 0.02 * hs(k, 2), NOS[2] + (dep ? -0.17 : 0.13) + 0.04 * hs(k, 3)]);
    }
    for (let k = 0; k < CHEEK_N; k++) { const a = k * 2.399, r = 0.25 + 0.55 * Math.sqrt((k + 0.5) / CHEEK_N); this.cheek.push([r * Math.cos(a), -0.35 + 0.5 * r * Math.sin(a), 0.1 * Math.sin(a * 1.7)]); }
    for (let k = 0; k < SQ_N; k++) this.sq.push([HEAD[0] + VOX_L[0] - 0.2 + 0.13 * (k % 4) + 0.03 * hs(k, 5), HEAD[1] + VOX_L[1] + 0.68 + 0.17 * Math.floor(k / 4), HEAD[2] + VOX_L[2] - 0.2]);
    this.update(4, 300 / FPS, null);
  }
  private put(i: number, x: number, y: number, z: number, s: number, sx: number, sy: number, cell: number, rot = 0) {
    this.p.set(x, y, z); this.e.set(0, 0, rot); this.q.setFromEuler(this.e); this.sc.set(s * sx, s * sy, s);
    this.m4.compose(this.p, this.q, this.sc); this.mesh.setMatrixAt(i, this.m4); this.cell.setX(i, cell);
  }
  private hide(i: number) { this.m4.makeScale(0, 0, 0); this.mesh.setMatrixAt(i, this.m4); }
  /** cheek: the balloon's centre + radius (world) */
  update(id: number, t: number, cheek: { c: V3; r: number } | null) {
    const f = t * FPS, H = houseAt(id, t);
    this.mesh.visible = id === 4;
    if (id !== 4) return;
    let j = 0;
    for (let i = 0; i < STREAM_N; i++, j++) {
      const s = sAt(i, f);
      if (s <= 0) { this.hide(j); continue; }
      const grow = smooth(s / 0.18);                                                          // out of the bellows' nozzle
      if (s < S_EXIT) {
        const P = along3(PATH, s / PL), Pn = along3(PATH, Math.min(1, (s + 0.05) / PL)), dir = Pn[0] - P[0] >= 0 ? 1 : -1;
        const w = smooth((s - (S_EXIT - 0.6)) / 0.5), door = (i % 2 ? -1 : 1) * NOSTRIL_DZ;   // alternate doors at the end
        const z = P[2] - 0.12 * (1 - w) + door * w;
        const mus = s > S_VOX, jam = f >= 365 && sU(i, 365) < S_EXIT, moving = sU(i, f) - s < 0.01;
        const step = Math.floor((f + i * 3) / 4) % 2, bob = moving ? (mus ? 0.018 : 0.01) * Math.abs(Math.sin(((f + i * 3) / 4) * Math.PI)) : 0;
        const cell = jam && !moving ? 4 : mus ? 2 + step : step;
        this.put(j, P[0], P[1] - 0.11 + bob, z, grow, dir, jam && !moving ? 0.86 : 1, cell, mus && moving ? -0.08 * dir : 0);
        continue;
      }
      // OUTSIDE: it becomes a NOTE drifting up-right toward OUT_NOSE, wobbling, then fading out
      // CLAMP! (365): the notes already outside are choked too (QA B18): frozen where they were, they crumple + drop out of the sky (365-379)
      const fe = Math.min(f, 365), dropT = Math.max(0, f - 365), k = (sU(i, fe) - S_EXIT) / OUT_LEN;
      if (k >= 1 || dropT >= 14) { this.hide(j); continue; }
      const door = (i % 2 ? -1 : 1) * NOSTRIL_DZ, E: V3 = [NOS[0] + 0.05, NOS[1] - 0.06, NOS[2] + door];
      const O: V3 = [OUT_NOSE[0] + 0.25 * (hs(i, 7) - 0.5), OUT_NOSE[1] + 0.3 * hs(i, 8), OUT_NOSE[2] - 0.15 * (i % 2)];
      const kk = smooth(k), x = E[0] + (O[0] - E[0]) * kk + 0.05 * Math.sin(fe * 0.21 + i), y = E[1] + (O[1] - E[1]) * kk * (0.6 + 0.4 * kk) - 0.1 * Math.sin(Math.PI * Math.min(1, k * 3)) * (1 - k);
      const crush = smooth(dropT / 3), sz = 1.25 * smooth(k / 0.06) * (1 - smooth((k - 0.72) / 0.28)) * (1 - smooth((dropT - 6) / 8));
      this.put(j, x, y - 0.12 * sz - 0.0035 * dropT * dropT, E[2] + (O[2] - E[2]) * kk, sz, 1 + 0.3 * crush, 1 - 0.45 * crush, 6, 0.25 * Math.sin(fe * 0.17 + i * 1.3) + 0.9 * crush * (i % 2 ? 1 : -1));
    }
    // THE PILE: filled in a fixed order (only grows); the front ones bang on the doors (frame pairs)
    const nP = PILE_N * H.pile;
    for (let k = 0; k < PILE_N; k++, j++) {
      const g = clamp01(nP - k); if (g <= 0) { this.hide(j); continue; }
      const P = this.pile[k], front = k < 6, bang = front && H.bang !== 0;
      const sgs = smooth(g);
      this.put(j, P[0] + (bang ? 0.012 * H.bang : 0), P[1] - 0.1, P[2], sgs, k % 3 ? 1 : -1, 0.88, bang && k % 2 === 0 ? 5 : 4, bang ? 0.06 * H.bang : 0.05 * (hs(k, 9) - 0.5));
    }
    // THE CHEEK: pressed inside the balloon (in order with houseAt.cheek: only grows)
    const nC = CHEEK_N * H.cheek;
    for (let k = 0; k < CHEEK_N; k++, j++) {
      const g = clamp01(nC - k); if (g <= 0 || !cheek) { this.hide(j); continue; }
      const P = this.cheek[k], r = cheek.r;
      this.put(j, cheek.c[0] + P[0] * r * 0.75, cheek.c[1] + P[1] * r * 0.6, cheek.c[2] + 0.15 + P[2] * r, smooth(g) * 1.15, k % 2 ? 1 : -1, 1, 7, 0.1 * (hs(k, 4) - 0.5));
    }
    // THE SQUASH: beans sliding down the throat onto the singer's head (behind his card)
    for (let k = 0; k < SQ_N; k++, j++) {
      const g = clamp01(H.squash * SQ_N * 1.3 - k); if (g <= 0) { this.hide(j); continue; }
      const P = this.sq[k], u = smooth(g);
      this.put(j, P[0], P[1] + 0.35 * (1 - u), P[2], u, k % 2 ? 1 : -1, 0.9, 4, 0.08 * (hs(k, 6) - 0.5));
    }
    this.mesh.instanceMatrix.needsUpdate = true; this.cell.needsUpdate = true;
  }
}
