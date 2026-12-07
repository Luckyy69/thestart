// OWNER: agent b (interior). THE AIR CROWD of "Trapdoor Throat" (adapted from hum's body_air.ts): fluffy white-blue CLOUD BEANS, ONE
// InstancedMesh of cut-out cards from a Canvas2D atlas, NOINK (the drawings carry their own ink), Lambert + a self-glow, facing the
// cameras (+z), mirrored to face their way. Per-instance colour = the held-breath BLUE (only grows).
//   THE THROAT (shot 3): a steady stream along AIR_PATH (extended: they walk in through the nostril from outside the nose, and on down
//     the windpipe into the collar). From the BLOCK (447: the trapdoor is about to slam) the beans already past the stop line HURRY
//     through the hole (all in by 451); the beans behind it walk on until they reach their PILE SLOT (rank order: never a jump), so
//     THE PILE grows behind the stop line in a fixed fill order (only grows: two squashed interleaved columns climbing back up the lane,
//     the front two BANG on frame pairs 466-502). 510-540 every bean freezes holding its breath (puffed cheeks) and goes BLUE
//     (throatAt.blue); from 546 the jam RUSHES down the windpipe in order (relief faces), the stream behind it at rush speed.
//   THE BABY THROAT (shot 5): smaller, sleepier beans strolling along BAIR_PATH from 790: in at the nose, down the rock's CHIMNEY (seen
//     through its front slot), through the rock (hidden inside it) and out of its bottom into the windpipe. One waves at the duck.
import * as THREE from "three";
import { ctex } from "../bridge/paint";
import { NOINK } from "../bridge/ink";
import { V3, FPS, THROAT, BABY, AIR_PATH, AIR_STOP_U, BAIR_PATH, SW_PAL, throatAt, babyAt, along3, polyLen3, smooth, clamp01, pair } from "./story";

const CELLS = 11, CW = 160, CH = 256, INK = "#241726";
type G = CanvasRenderingContext2D;
const ell = (g: G, x: number, y: number, rx: number, ry: number, fill: string, lw = 0, rot = 0) => {
  g.beginPath(); g.ellipse(x, y, rx, ry, rot, 0, Math.PI * 2); g.fillStyle = fill; g.fill(); if (lw) { g.lineWidth = lw; g.strokeStyle = INK; g.stroke(); }
};
/** a fluffy cloud body: a union of bumps (ink only on the outer silhouette) */
const cloud = (g: G, cx: number, cy: number, rx: number, ry: number, lw = 7) => {
  const B: [number, number, number][] = [[0, 0, 1]];
  for (let i = 0; i < 9; i++) { const a = (i / 9) * Math.PI * 2 + 0.3; B.push([Math.cos(a) * 0.78, Math.sin(a) * 0.8, 0.36]); }
  const draw = (extra: number, fill: string) => { g.fillStyle = fill; for (const [x, y, r] of B) { g.beginPath(); g.ellipse(cx + x * rx, cy + y * ry, r * rx + extra, r * ry + extra, 0, 0, Math.PI * 2); g.fill(); } };
  draw(lw, INK); draw(0, SW_PAL.air);
  g.save(); g.beginPath(); for (const [x, y, r] of B) g.ellipse(cx + x * rx, cy + y * ry, r * rx, r * ry, 0, 0, Math.PI * 2); g.clip();
  g.fillStyle = "rgba(140,170,220,0.42)"; g.beginPath(); g.ellipse(cx + rx * 0.85, cy + ry * 0.35, rx * 0.75, ry * 0.95, 0, 0, Math.PI * 2); g.fill();
  g.fillStyle = "rgba(255,255,255,0.9)"; g.beginPath(); g.ellipse(cx - rx * 0.4, cy - ry * 0.55, rx * 0.3, ry * 0.16, -0.4, 0, Math.PI * 2); g.fill();
  g.restore();
};
const legs = (g: G, cx: number, y: number, k: 0 | 1, dangle = false) => {
  g.lineCap = "round";
  for (const s of [-1, 1]) {
    const sw = dangle ? s * 4 : (k ? -s : s) * 12, x = cx + s * 16;
    g.strokeStyle = INK; g.lineWidth = 12; g.beginPath(); g.moveTo(x, y - 18); g.lineTo(x + sw, y + (dangle ? 14 : 10)); g.stroke();
    g.strokeStyle = SW_PAL.airDk; g.lineWidth = 6; g.stroke();
    if (dangle) ell(g, x + sw, y + 17, 8, 7, SW_PAL.airDk, 4); else ell(g, x + sw + 6, y + 13, 12, 7, SW_PAL.airDk, 4);
  }
};
const arm = (g: G, x0: number, y0: number, x1: number, y1: number) => {
  g.lineCap = "round"; g.strokeStyle = INK; g.lineWidth = 12; g.beginPath(); g.moveTo(x0, y0); g.lineTo(x1, y1); g.stroke();
  g.strokeStyle = SW_PAL.air; g.lineWidth = 6; g.stroke(); ell(g, x1, y1, 12, 11, SW_PAL.air, 4.5);
};
type Face = "happy" | "wheee" | "grumpy" | "oof" | "shout" | "puff" | "haah" | "sleepy";
const face = (g: G, cx: number, y: number, kind: Face) => {
  g.strokeStyle = INK; g.lineCap = "round";
  const cheeks = (a = 0.55) => { ell(g, cx - 24, y + 12, 7, 4.5, `rgba(255,140,170,${a})`); ell(g, cx + 24, y + 12, 7, 4.5, `rgba(255,140,170,${a})`); };
  if (kind === "grumpy") {
    for (const s of [-1, 1]) { ell(g, cx + s * 13, y + 2, 5, 5, INK); g.lineWidth = 4.5; g.beginPath(); g.moveTo(cx + s * 22, y - 12); g.lineTo(cx + s * 6, y - 5); g.stroke(); }
    g.lineWidth = 4; g.beginPath(); g.moveTo(cx - 10, y + 18); g.quadraticCurveTo(cx, y + 11, cx + 10, y + 18); g.stroke(); return;
  }
  if (kind === "oof") {
    for (const s of [-1, 1]) { g.lineWidth = 4.5; const x = cx + s * 13; g.beginPath(); g.moveTo(x - 5, y - 5); g.lineTo(x + 5, y + 5); g.moveTo(x + 5, y - 5); g.lineTo(x - 5, y + 5); g.stroke(); }
    ell(g, cx, y + 18, 6, 7, "#6a2a3a", 3); return;
  }
  if (kind === "shout") {
    for (const s of [-1, 1]) { ell(g, cx + s * 13, y, 5, 5, INK); g.lineWidth = 4.5; g.beginPath(); g.moveTo(cx + s * 22, y - 13); g.lineTo(cx + s * 6, y - 6); g.stroke(); }
    ell(g, cx, y + 20, 10, 9, "#6a2a3a", 3.5); return;
  }
  if (kind === "puff") {
    for (const s of [-1, 1]) { g.lineWidth = 4.5; g.beginPath(); g.moveTo(cx + s * 20, y - 4); g.lineTo(cx + s * 8, y); g.lineTo(cx + s * 20, y + 4); g.stroke(); }
    ell(g, cx - 27, y + 15, 11, 9, "rgba(255,120,150,0.75)"); ell(g, cx + 27, y + 15, 11, 9, "rgba(255,120,150,0.75)");
    g.lineWidth = 4; g.beginPath(); g.moveTo(cx - 6, y + 20); g.lineTo(cx + 6, y + 20); g.stroke(); return;
  }
  if (kind === "haah") {
    for (const s of [-1, 1]) { g.lineWidth = 4.5; g.beginPath(); g.arc(cx + s * 13, y + 3, 6, Math.PI * 1.1, Math.PI * 1.9); g.stroke(); }
    ell(g, cx, y + 21, 11, 12, "#6a2a3a", 3.5); ell(g, cx, y + 27, 6, 4, "#ff8a9a"); cheeks(0.7); return;
  }
  if (kind === "sleepy") {
    for (const s of [-1, 1]) { g.lineWidth = 4.5; g.beginPath(); g.arc(cx + s * 13, y - 1, 6, Math.PI * 0.15, Math.PI * 0.85); g.stroke(); }
    cheeks(0.6); g.lineWidth = 4; g.beginPath(); g.arc(cx, y + 10, 7, 0.3, Math.PI - 0.3); g.stroke(); return;
  }
  if (kind === "wheee") {
    for (const s of [-1, 1]) ell(g, cx + s * 13, y - 1, 5.5, 7, INK);
    cheeks(0.6); ell(g, cx, y + 17, 9, 8, "#6a2a3a", 3); return;
  }
  for (const s of [-1, 1]) ell(g, cx + s * 13, y, 5, 6, INK);
  cheeks(); g.lineWidth = 4; g.beginPath(); g.arc(cx, y + 10, 8, 0.25, Math.PI - 0.25); g.stroke();
};
/** the atlas: 0/1 march, 2 float down (arms up, wheee), 3 squashed grumpy, 4 squashed oof, 5 BANGING (fists up, shouting), 6 holding
 *  its breath (puffed cheeks), 7 the relief rush (arms forward, HAAH), 8/9 sleepy stroll (baby throat), 10 waving */
const atlas = () => {
  const t = ctex("sw_air_atlas", CELLS * CW, CH, (g) => {
    for (let c = 0; c < CELLS; c++) {
      const cx = c * CW + CW / 2;
      if (c === 0 || c === 1) { legs(g, cx, 228, c as 0 | 1); cloud(g, cx, 160, 50, 62); face(g, cx + 6, 140, "happy"); }
      if (c === 2) { arm(g, cx - 36, 140, cx - 46, 84); arm(g, cx + 36, 140, cx + 46, 84); legs(g, cx, 226, 0, true); cloud(g, cx, 158, 50, 60); face(g, cx + 2, 142, "wheee"); }
      if (c === 3) { cloud(g, cx, 186, 64, 50); face(g, cx + 2, 178, "grumpy"); }
      if (c === 4) { cloud(g, cx, 188, 66, 48); face(g, cx - 2, 180, "oof"); }
      if (c === 5) { arm(g, cx - 38, 160, cx - 54, 100); arm(g, cx + 38, 160, cx + 54, 100); cloud(g, cx, 186, 60, 52); face(g, cx, 172, "shout"); }
      if (c === 6) { legs(g, cx, 228, 0); cloud(g, cx, 156, 60, 64); face(g, cx + 2, 144, "puff"); }
      if (c === 7) { arm(g, cx + 10, 150, cx + 60, 132); legs(g, cx - 2, 228, 1); cloud(g, cx, 160, 50, 62); arm(g, cx - 14, 158, cx + 44, 154); face(g, cx + 8, 136, "haah"); }
      if (c === 8 || c === 9) { legs(g, cx, 228, (c - 8) as 0 | 1); cloud(g, cx, 160, 50, 62); face(g, cx + 6, 140, "sleepy"); }
      if (c === 10) { legs(g, cx, 228, 0); cloud(g, cx, 160, 50, 62); arm(g, cx + 40, 150, cx + 58, 80); face(g, cx + 4, 140, "happy"); }
    }
  });
  t.wrapS = t.wrapT = THREE.ClampToEdgeWrapping; t.generateMipmaps = true; t.minFilter = THREE.LinearMipmapLinearFilter;
  return t;
};

const hs = (a: number, b: number) => { const s = Math.sin(a * 127.1 + b * 311.7) * 43758.5453; return s - Math.floor(s); };
const Ht = (x: number, y: number, z: number): V3 => [THROAT[0] + x, THROAT[1] + y, THROAT[2] + z];
const Hb = (x: number, y: number, z: number): V3 => [BABY[0] + x, BABY[1] + y, BABY[2] + z];
// ---------------- THE THROAT stream ----------------
/** the walking route: in from outside the nose tip, AIR_PATH, then on down into the collar (hidden there) */
const PATH3: V3[] = [Ht(2.45, 3.48, -0.35), ...AIR_PATH, Ht(0.42, -0.35, -0.35)];
const L3 = polyLen3(PATH3), PRE = polyLen3([PATH3[0], PATH3[1]]);
const S_STOP = PRE + AIR_STOP_U * polyLen3(AIR_PATH);
/** metres along PATH3 at the windpipe hole (the beans past it are "in") */
const S_HOLE = PRE + polyLen3(AIR_PATH.slice(0, 6));
const V3S = 0.05, GAP = 0.34, QG = 0.062, F_BLOCK = 447, F_REL = 546, K3 = 110;
/** the walking speed (m / frame) at frame f: starts slow at the cut (277-290), freezes 510-546, RUSH from 546 */
const speed3 = (f: number) => { const S = throatAt(3, f / FPS); return V3S * (Math.max(0.35, S.flow) * (1 - S.hold) + 2.2 * S.rush); };
const FT: number[] = [];
{ let F = L3 - 0.3; for (let f = 277; f <= 600; f++) { FT[f] = F; F += speed3(f + 0.5); } }
const Fat = (f: number) => { const a = Math.max(277, Math.min(599, Math.floor(f))), k = Math.max(0, Math.min(1, f - a)); return FT[a] + (FT[a + 1] - FT[a]) * k; };
/** bean k's free (unblocked) distance */
const sFree = (k: number, f: number) => Fat(f) - k * GAP;
/** the first bean held by the block (the queue head) */
const K_HEAD = (() => { for (let k = 0; k < K3; k++) if (sFree(k, F_BLOCK) <= S_STOP) return k; return K3; })();
/** pile slot r: its lane distance + its offset (three interleaved squashed columns) */
const slotS = (r: number) => S_STOP - r * QG;
const slotOff = (r: number): V3 => [[-0.04, 0.15, 0.06][r % 3] + 0.02 * (hs(r, 1) - 0.5), 0, [-0.1, 0.06, -0.26][r % 3] - 0.005 * r];
/** bean k's effective state at frame f */
const bean3 = (k: number, f: number): { s: number; held: boolean; arrived: boolean; rank: number; hurry: boolean } => {
  const s0 = sFree(k, f);
  if (f < F_BLOCK) return { s: s0, held: false, arrived: false, rank: -1, hurry: false };
  if (k < K_HEAD) { const b = sFree(k, F_BLOCK); return { s: b + (s0 - b) * 3.2, held: false, arrived: false, rank: -1, hurry: true }; }
  const r = k - K_HEAD, q = slotS(r);
  if (f < F_REL) return { s: Math.min(s0, q), held: true, arrived: s0 >= q, rank: r, hurry: false };
  const go = Fat(f) - Fat(F_REL);
  return { s: Math.min(s0, q + go), held: true, arrived: false, rank: r, hurry: false };
};
/** THE PILE (contract): PILE_N slots; slot i (world); n = beans arrived in the pile now (only grows; 0 after the release) */
export const PILE_N = 22;
export const pileSlot = (i: number): V3 => { const P = along3(PATH3, slotS(i) / L3), o = slotOff(i); return [P[0] + o[0], P[1] + o[1], P[2] + o[2]]; };
export const pileCount = (f: number) => {
  if (f < F_BLOCK || f >= F_REL) return 0;
  let n = 0; for (let k = K_HEAD; k < K3 && n < PILE_N; k++) if (bean3(k, f).arrived) n++; else break;
  return n;
};
// ---------------- THE BABY THROAT stream ----------------
// (QA-B fix 16) they WALK ON the nose-tunnel floor (sets_baby TUN_Y 2.96), HOP across the little gap onto the chimney rim, drop down the
// chimney + through the rock, and pop out under it into the windpipe (its smoothed bend: sets_baby)
const PATHB: V3[] = [Hb(1.95, 2.985, -0.6), Hb(0.36, 2.985, -0.6), Hb(0.2, 3.13, -0.6), Hb(0.02, 3.1, -0.6), Hb(-0.05, 2.9, -0.6), ...BAIR_PATH.slice(3, 4), Hb(-0.05, 0.9, -0.6), Hb(0.0, 0.42, -0.6), Hb(0.1, 0.1, -0.6), Hb(0.18, -0.4, -0.6)];
const LB = polyLen3(PATHB), VB = 0.046, GAPB = 0.42;
const FB = (f: number) => { let F = 0; for (let x = 790; x < f; x++) F += VB * babyAt(5, (x + 0.5) / FPS).air; return F + 0.35; };

export class AirCrowd {
  mesh: THREE.InstancedMesh;
  private cell: THREE.InstancedBufferAttribute;
  private m4 = new THREE.Matrix4(); private q = new THREE.Quaternion(); private e = new THREE.Euler(); private p = new THREE.Vector3(); private sc = new THREE.Vector3(); private col = new THREE.Color();
  private n = 64;
  /** beans vanish behind the collar plinth (world y below this): they walk on down "into the neck", never pop */
  private clipY = { value: 0.2 };
  constructor() {
    const geo = new THREE.PlaneGeometry(0.18, 0.288); geo.translate(0, 0.144, 0);
    this.cell = new THREE.InstancedBufferAttribute(new Float32Array(this.n), 1); this.cell.setUsage(THREE.DynamicDrawUsage);
    geo.setAttribute("aCell", this.cell);
    const mat = new THREE.MeshLambertMaterial({ map: atlas(), alphaTest: 0.5, side: THREE.DoubleSide });
    mat.onBeforeCompile = (sh) => {
      sh.uniforms.uClipY = this.clipY;
      sh.vertexShader = sh.vertexShader.replace("#include <common>", "#include <common>\nattribute float aCell;\nvarying float vSwY;").replace("#include <uv_vertex>", `#include <uv_vertex>\nvMapUv.x = (vMapUv.x + aCell) / ${CELLS.toFixed(1)};`)
        .replace("#include <project_vertex>", "#include <project_vertex>\nvSwY = (modelMatrix * instanceMatrix * vec4(transformed, 1.0)).y;");
      sh.fragmentShader = sh.fragmentShader.replace("#include <common>", "#include <common>\nvarying float vSwY;\nuniform float uClipY;").replace("#include <clipping_planes_fragment>", "#include <clipping_planes_fragment>\nif (vSwY < uClipY) discard;")
        .replace("#include <emissivemap_fragment>", "#include <emissivemap_fragment>\ntotalEmissiveRadiance += diffuseColor.rgb * 0.85;");
    };
    mat.customProgramCacheKey = () => "swAirCrowd";
    this.mesh = new THREE.InstancedMesh(geo, mat, this.n);
    this.mesh.frustumCulled = false; this.mesh.layers.set(NOINK); this.mesh.castShadow = false; this.mesh.receiveShadow = false;
    for (let i = 0; i < this.n; i++) this.mesh.setColorAt(i, this.col.set(1, 1, 1));
  }
  private put(i: number, P: V3, s: number, sx: number, sy: number, cell: number, rot: number, blue: number) {
    this.p.set(P[0], P[1], P[2]); this.e.set(0, 0, rot); this.q.setFromEuler(this.e); this.sc.set(s * sx, s * sy, s);
    this.m4.compose(this.p, this.q, this.sc); this.mesh.setMatrixAt(i, this.m4); this.cell.setX(i, cell);
    this.col.setRGB(1 - 0.66 * blue, 1 - 0.24 * blue, 1); this.mesh.setColorAt(i, this.col); // (QA-A B17) a clear cartoon cyan-blue
  }
  private hide(i: number) { this.m4.makeScale(0, 0, 0); this.mesh.setMatrixAt(i, this.m4); }
  /** the walking direction (+1 right / -1 left) and how vertical the lane is (0..1) at s */
  private dirAt(path: V3[], L: number, s: number): [number, number] {
    const A = along3(path, Math.max(0, s - 0.05) / L), B = along3(path, Math.min(L, s + 0.25) / L), dx = B[0] - A[0], dy = B[1] - A[1];
    return [dx >= 0 ? 1 : -1, clamp01((Math.abs(dy) / Math.max(1e-4, Math.hypot(dx, dy)) - 0.75) / 0.2)];
  }
  update(id: number, t: number) {
    const f = t * FPS;
    this.mesh.visible = id === 3 || id === 5;
    if (!this.mesh.visible) return;
    this.clipY.value = 0.24;
    let j = 0;
    if (id === 3) {
      const S = throatAt(id, t);
      for (let k = 0; k < K3 && j < this.n; k++) {
        const B = bean3(k, f);
        if (B.s <= 0.02 || B.s >= L3 - 0.02) continue;
        // (cam pass) cast draws the first 3 pile slots as expressive hero cards (cast pileHeroOn, mirrored here to avoid an import cycle)
        if (B.held && B.rank >= 0 && B.rank < 3 && f < 568 && (pileCount(f) > B.rank || (f >= 500 && S.rush < 0.999))) continue;
        const P = along3(PATH3, B.s / L3), [dir, vert] = this.dirAt(PATH3, L3, B.s);
        const moving = !B.arrived && S.hold < 0.5;
        const step = Math.floor((f + k * 3) / 4) % 2, bob = moving ? 0.012 * Math.abs(Math.sin(((f + k * 3) / 4) * Math.PI)) : 0;
        let cell = vert > 0.5 ? 2 : step, sy = 1, rot = moving ? -0.06 * dir * (1 - vert) : 0, ox = 0, oz = 0;
        if (B.held && B.rank >= 0) {
          const near = smooth((B.s - (slotS(B.rank) - 0.3)) / 0.3), o = slotOff(B.rank);
          ox = o[0] * near; oz = o[2] * near;
          if (B.arrived) { cell = B.rank < 2 && f >= 466 && f < 502 && pair(f) > 0 ? 5 : B.rank % 3 === 1 ? 4 : 3; sy = 0.84; rot = 0.06 * (hs(B.rank, 3) - 0.5); }
        }
        if (B.hurry) cell = vert > 0.5 ? 2 : step;
        if (S.hold > 0.5) { cell = 6; rot = 0; sy = 1; }
        if (f >= F_REL && B.held) cell = vert > 0.5 ? 2 : 7;
        if (S.hold > 0.5 && B.held && B.arrived) sy = 0.9;
        // a tiny pre-cut wobble guard: everything grows in from the nostril over its first 0.25 m (inside the nose: hidden anyway)
        const g = smooth((B.s - 0.05) / 0.25);
        this.put(j++, [P[0] + ox + (vert > 0.5 ? 0.05 : 0), P[1] - 0.03 + bob, P[2] + oz + 0.01 * (k % 3)], g, dir, sy, cell, rot, S.blue);
      }
    } else {
      const Bb = babyAt(id, t);
      if (Bb.air > 0.001) {
        const F = FB(f);
        for (let k = 0; k < 20 && j < this.n; k++) {
          const s = F - k * GAPB;
          if (s <= 0.02 || s >= LB - 0.02) continue;
          const P = along3(PATHB, s / LB), [dir, vert] = this.dirAt(PATHB, LB, s), step = Math.floor((f + k * 5) / 5) % 2;
          const cell = vert > 0.5 ? 2 : k === 1 && Bb.wave > 0.15 ? 10 : 8 + step, bob = vert > 0.5 ? 0 : 0.01 * Math.abs(Math.sin(((f + k * 5) / 5) * Math.PI));
          // (QA-B fix 16) 1.5x, ONE colour (bright white, never grey in the tunnel shade)
          this.put(j++, [P[0] + (vert > 0.5 ? 0.02 : 0), P[1] - 0.017 + bob, P[2] + 0.005 * k], 1.2 * smooth((s - 0.05) / 0.25), dir, 1, cell, 0, 0);
          this.mesh.setColorAt(j - 1, this.col.setRGB(1.35, 1.35, 1.4));
        }
      }
    }
    for (; j < this.n; j++) this.hide(j);
    this.mesh.instanceMatrix.needsUpdate = true; this.cell.needsUpdate = true; if (this.mesh.instanceColor) this.mesh.instanceColor.needsUpdate = true;
  }
}
/** sanity numbers for the report / debugging */
export const AIR_DBG = { L3, S_STOP, S_HOLE, K_HEAD };
