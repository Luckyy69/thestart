// OWNER: agent a (sets). THE SUNNY CITY PARK (local to PARK; every shot): a golden-hour meadow, lit by the world rig + lightfx (see
// sets_layout PARKD). A NEW LOCATION: not the Callname boardwalk, not a street, not an interior: ONE lawn, ONE path, ONE pond, ONE skyline.
//   THE LAWN      ONE soft rolling height field at LAWN_Y (FLAT within ~13 m of BEAN / PAL / every camera; round swells further out, a gentle
//                 rise to the far tree line). SOFT PAINTED GRASS: wide mowing stripes running away from the lens + broad light / dark drifts as
//                 smooth VERTEX COLOURS (no geometry, no hard edge: the ink pass never sees a stripe), a painted tuft texture (lawnTex), a
//                 sprinkle of tiny daisies (NOINK), a warm hazy yellow-green far off.
//   THE PATH      a pale warm gravel ribbon (PATH_W) along a smooth curve through PATH_PTS behind the characters; its alpha FEATHERS out at
//                 both edges (gravelTex), lying on the lawn (NOINK: no ink line at its edge).
//   SHADE BLOBS   painted soft cool shade on the lawn under + behind every tree / bush / bed: LONG soft ellipses toward the lens in "golden"
//                 (the low sun behind them), soft ROUND contact shade in "shade" (the cloud over the sun): crossfaded on dusk(t).
//   THE BUSHES    chunky ROUND bushes (BUSHES [x, z, r]: 3-5 lumpy round leafy balls each, dark belly -> light crown, a backlit warm rim +
//                 leaf translucency); two of them flowering (round white / pink dots). BUSHES[0] = THE BUSH the ball bonks into (BUSH_HIT):
//                 its own group, pivot at its foot, squash + jiggle on bushWobble(t).
//   THE BEDS      round raised flower beds (FLOWER_BEDS): a ring of round border stones, a dark soil mound, a round leafy mound dotted with
//                 round blossoms (NOINK dots, no stems, no sticks).
//   THE POND      a round pond (POND_C, POND_R): a ring of round stones, a self-lit sky-reflecting surface (fresnel, the warm sun glint in
//                 "golden", loop-safe round ripple rings), round notched lily pads + round pink lily flowers.
//   THE TREES     big ROUND trees (TREES [x, z, crown r, trunk r]): 7 lumpy round leafy balls per crown (backlit warm rim), THICK short
//                 flared trunks, all far behind everyone; a far TREE LINE of round crowns at ~40-52 m hides the lawn's horizon.
//   THE SKYLINE   soft rounded pastel towers + domes far away (SKYLINE_Z .. -96): round-topped towers, a big dome low under the sun, stepped
//                 towers, round-topped slabs, rows of round windows, a warm lit side toward the sun, hazy feet; NOINK, NO text, NO antennae.
//   THE SKY       painted cumulus sprites (gold <-> day palettes crossfaded on dusk; never in the watermark corner, calm under the hook text),
//                 THE SUN DISC (sunDiscPt), THE CLOUD (cloudPt / cloudAt: a big soft ROUND cumulus, lavender belly, drifting over the disc
//                 259-274 with a bright additive SILVER RIM (cloudAt.rim), off 726-746; sprite opacity cloudAt.op so the loop seam never jumps).
// The picnic blanket + basket are props'; BEAN + PAL + THE BALL cast's / fx's; puffs fx's; glows, pools + the cloud's rim glow lightfx's.
import * as THREE from "three";
import { PARK, SL_PAL, SUN_R_DEG, BEAN_SPOT, PAL_TOSS, PAL_NEAR, dusk, sunDiscPt, cloudPt, cloudAt, bushWobble, cyc, cycSin, smooth } from "./story";
import { PARKD } from "./sets_layout";
import { hm, rimMat, vn } from "./sets_mat";
import { Bat, TRS, lump } from "./sets_kit";
import { NOINK } from "../bridge/ink";
import { rng, cloudHD } from "../bridge/paint";
import { untone } from "../bridge/shade";
import { LAWN_TILE, PATH_TILE, lawnTex, leafTex, barkTex, gravelTex, blobTex, daisyTex, winTex, theCloudTex, theCloudRimTex, sunDiscTex } from "./sets_sl_tex";

const H = PARKD, P = SL_PAL;
const col = (h: string) => new THREE.Color(h);
const TAU = Math.PI * 2;
const cl01 = (x: number) => Math.max(0, Math.min(1, x));

// ============================================================================ THE LAWN's height (flat round the action, soft swells beyond)
const FLAT_C: [number, number] = [0.6, 1.5];
const flatD = (x: number, z: number) => Math.hypot((x - FLAT_C[0]) * 0.8, z - FLAT_C[1]);
/** the lawn height at (x, z) (local): exactly LAWN_Y within ~13 m of the action, round swells + a gentle rise toward the far tree line */
export const lawnH = (x: number, z: number) => {
  const m = smooth((flatD(x, z) - 13) / 20);
  if (m <= 0) return H.lawnY;
  const sw = 2.0 * vn(x * 0.045 + 3.1, z * 0.05 + 1.7) + 0.8 * vn(x * 0.11 + 9, z * 0.1 + 4) - 1.1;
  return H.lawnY + m * (Math.max(-0.4, sw) * 1.1 + 0.9 * smooth((-z - 24) / 30));
};

/** a grid geometry over sample lists (local), uv in metres / tile, vertex colours from c(x, z, y); faces point UP */
const grid = (xs: number[], zs: number[], h: (x: number, z: number) => number, c: (x: number, z: number, y: number, o: THREE.Color) => void, tile: number) => {
  const nx = xs.length, nz = zs.length, pos = new Float32Array(nx * nz * 3), cl = new Float32Array(nx * nz * 3), uv = new Float32Array(nx * nz * 2), o = new THREE.Color();
  for (let j = 0; j < nz; j++) for (let i = 0; i < nx; i++) {
    const x = xs[i], z = zs[j], y = h(x, z), k = j * nx + i;
    pos.set([x, y, z], k * 3); uv.set([x / tile, -z / tile], k * 2); c(x, z, y, o); cl.set([o.r, o.g, o.b], k * 3);
  }
  const idx: number[] = [];
  for (let j = 0; j < nz - 1; j++) for (let i = 0; i < nx - 1; i++) { const a = j * nx + i, b = a + 1, d = a + nx, e = d + 1; idx.push(a, d, b, b, d, e); }
  return upGeo(pos, uv, cl, idx);
};
/** an indexed geometry whose triangles all face UP (flips the winding when needed) */
const upGeo = (pos: ArrayLike<number>, uv: ArrayLike<number>, cl: ArrayLike<number>, idx: number[]) => {
  const g = new THREE.BufferGeometry();
  g.setAttribute("position", new THREE.Float32BufferAttribute(Array.from(pos), 3)); g.setAttribute("uv", new THREE.Float32BufferAttribute(Array.from(uv), 2));
  g.setAttribute("color", new THREE.Float32BufferAttribute(Array.from(cl), 3));
  const p = g.getAttribute("position") as THREE.BufferAttribute, i0 = idx[0], i1 = idx[1], i2 = idx[2];
  const ax = p.getX(i1) - p.getX(i0), az = p.getZ(i1) - p.getZ(i0), bx = p.getX(i2) - p.getX(i0), bz = p.getZ(i2) - p.getZ(i0);
  const ny = az * bx - ax * bz;   // y of (b-a) x (c-a)
  const out: number[] = [];
  if (ny < 0) for (let i = 0; i < idx.length; i += 3) out.push(idx[i], idx[i + 2], idx[i + 1]); else for (const k of idx) out.push(k);
  g.setIndex(out); g.computeVertexNormals();
  return g;
};
const range = (a: number, b: number, fine0: number, fine1: number, step: number, grow = 1.13) => {
  const out: number[] = [];
  for (let x = fine0; x <= fine1 + 1e-6; x += step) out.push(x);
  let x = fine1, s = step; while (x < b) { s *= grow; x = Math.min(b, x + s); out.push(x); }
  x = fine0; s = step; while (x > a) { s *= grow; x = Math.max(a, x - s); out.unshift(x); }
  return out;
};

// THE LAWN colour: soft painted grass (stripes + drifts as smooth vertex colours)
const C_LAWN = col("#86cc5e"), C_LAWN_LT = col("#a8dc6c"), C_LAWN_DK = col("#62ac4c"), C_STRIPE_LT = col("#a4da70"), C_STRIPE_DK = col("#74bc56"), C_FAR = col("#bcd474");
const STRIPE_W = 1.75, STRIPE_A = (11 * Math.PI) / 180;
const lawnCol = (x: number, z: number, _y: number, o: THREE.Color) => {
  o.copy(C_LAWN);
  const m1 = vn(x * 0.16 + 2, z * 0.16 + 7), m2 = vn(x * 0.055 + 11, z * 0.06 + 3);
  o.lerp(C_LAWN_LT, 0.45 * smooth((m1 - 0.35) / 0.5)).lerp(C_LAWN_DK, 0.35 * smooth((0.55 - m2) / 0.45));
  // the mowing stripes: wide soft bands running away from the lens (a soft sine profile, ~0.5 m feathered shoulders), fading out with distance
  const u = x * Math.cos(STRIPE_A) + z * Math.sin(STRIPE_A), s = Math.sin((Math.PI * u) / STRIPE_W);
  const band = smooth((s + 0.6) / 1.2), d = flatD(x, z), fade = 1 - smooth((d - 11) / 12);
  o.lerp(band > 0.5 ? C_STRIPE_LT : C_STRIPE_DK, Math.abs(band - 0.5) * 0.5 * fade);
  // far off: warm hazy yellow-green (aerial perspective toward the low sun)
  o.lerp(C_FAR, 0.55 * smooth((d - 20) / 70));
};

// ============================================================================ helpers: gradient-coloured round blobs
const _c = new THREE.Color();
/** recolour a geometry by its height between y0 (bottom colour) .. y1 (top colour) through a mid colour, uv x (su, sv) */
const tint = (g: THREE.BufferGeometry, y0: number, y1: number, bot: THREE.Color, mid: THREE.Color, top: THREE.Color, su = 1, sv = 1, var0 = 0, seed = 1) => {
  const p = g.getAttribute("position") as THREE.BufferAttribute, n = p.count, ca = new Float32Array(n * 3), r = rng(seed), jv = 1 + (r() * 2 - 1) * var0;
  for (let i = 0; i < n; i++) {
    const t = cl01((p.getY(i) - y0) / Math.max(1e-3, y1 - y0));
    if (t < 0.5) _c.copy(bot).lerp(mid, t * 2); else _c.copy(mid).lerp(top, (t - 0.5) * 2);
    ca.set([_c.r * jv, _c.g * jv, _c.b * jv], i * 3);
  }
  g.setAttribute("color", new THREE.BufferAttribute(ca, 3));
  const uv = g.getAttribute("uv") as THREE.BufferAttribute | undefined;
  if (uv) for (let i = 0; i < uv.count; i++) uv.setXY(i, uv.getX(i) * su, uv.getY(i) * sv);
  return g;
};
/** a lumpy full ball (radii, seeded bumps) moved by mx */
const ball = (rx: number, ry: number, rz: number, seed: number, mx: THREE.Matrix4, amp = 0.06, seg = 36) => { const g = lump(rx, ry, rz, seed, amp, seg, false); g.applyMatrix4(mx); return g; };

/** a round bush cluster at (x, y, z) of radius r into batch B (y = its foot) */
const bushInto = (B: Bat, mat: THREE.Material, x: number, y: number, z: number, r: number, seed: number) => {
  const rr = rng(seed * 31 + 5), n = 3 + Math.floor(rr() * 2.2);
  const parts: [number, number, number, number][] = [[0, r * 0.66, 0, r * 0.68]];
  for (let j = 0; j < n; j++) { const a = (j / n) * TAU + rr() * 0.8, d = r * (0.42 + 0.12 * rr()); parts.push([Math.cos(a) * d, r * (0.42 + 0.12 * rr()), Math.sin(a) * d * 0.75, r * (0.46 + 0.1 * rr())]); }
  parts.forEach(([dx, dy, dz, pr], j) => {
    const g = ball(pr, pr * 0.92, pr, seed * 7 + j, TRS(x + dx, y + dy, z + dz, rr() * 6), 0.07);
    B.add(tint(g, y, y + r * 1.35, col(P.bushDk), col(P.bush), col(P.bushHi), 3, 1.6, 0.05, seed * 3 + j), mat);
  });
};

// ============================================================================ THE POND (a self-lit painted shader)
const POND_VS = /* glsl */ `varying vec3 vW; varying float vFogDepth;
void main(){ vec4 w = modelMatrix * vec4(position, 1.0); vW = w.xyz; vec4 mv = viewMatrix * w; vFogDepth = -mv.z; gl_Position = projectionMatrix * mv; }`;
const POND_FS = /* glsl */ `uniform vec3 uDeep; uniform vec3 uSky; uniform vec3 uHi; uniform vec3 uGlint; uniform vec3 uSunDir; uniform vec2 uC; uniform float uR;
uniform float uPh; uniform float uGlintK; uniform vec3 fogColor; uniform float fogNear; uniform float fogFar; varying vec3 vW; varying float vFogDepth;
void main(){
  vec3 v = normalize(vW - cameraPosition);
  float fr = pow(1.0 - abs(v.y), 2.2);
  vec2 q = vW.xz - uC; float rr = length(q) / uR;
  vec3 c = mix(uDeep, uSky, 0.25 + 0.6 * fr);
  c = mix(c, vec3(1.0, 0.78, 0.55), 0.18 * fr * uGlintK / 1.4);
  c = mix(c, uDeep * 0.9, smoothstep(0.75, 1.0, rr) * 0.35);
  float ring = 0.0;
  for (int i = 0; i < 3; i++) {
    vec2 o = vec2(i == 0 ? -0.35 : (i == 1 ? 0.4 : 0.05), i == 0 ? 0.2 : (i == 1 ? -0.1 : -0.45)) * uR;
    float ph = fract(uPh + float(i) / 3.0), R = ph * 0.6 * uR, d = abs(length(q - o) - R);
    ring += (1.0 - smoothstep(0.0, 0.05 + 0.04 * ph, d)) * (1.0 - ph) * smoothstep(0.0, 0.1, ph);
  }
  c = mix(c, uHi, clamp(ring, 0.0, 1.0) * 0.55);
  vec3 rf = reflect(v, vec3(0.0, 1.0, 0.0));
  float gl = pow(max(dot(rf, uSunDir), 0.0), 60.0);
  c += uGlint * gl * uGlintK;
  float fk = smoothstep(fogNear, fogFar, vFogDepth) * 0.8;
  gl_FragColor = vec4(mix(c, fogColor, fk), 1.0);
}`;

// ============================================================================ THE SKYLINE profiles
/** a round-topped tower profile (lathe): radius w, height h, a quarter-ellipse cap of height w * cap */
const towerProf = (w: number, h: number, cap = 0.9) => {
  const pts = [new THREE.Vector2(0, 0), new THREE.Vector2(w, 0), new THREE.Vector2(w, h - w * cap)];
  for (let i = 1; i <= 12; i++) { const a = (i / 12) * (Math.PI / 2); pts.push(new THREE.Vector2(Math.max(0.001, w * Math.cos(a)), h - w * cap + Math.sin(a) * w * cap)); }
  return pts;
};

// ============================================================================ the shell
type SkyCloud = { m: THREE.Mesh[]; mats: THREE.MeshBasicMaterial[]; w: number };
export class ParkShell {
  root = new THREE.Group();
  private bush = new THREE.Group();
  private sun: THREE.Mesh; private sunMat: THREE.MeshBasicMaterial;
  private cloud: THREE.Mesh; private cloudMat: THREE.MeshBasicMaterial;
  private rim: THREE.Mesh; private rimMat: THREE.MeshBasicMaterial;
  private pondMat: THREE.ShaderMaterial;
  private shadeGold: THREE.MeshBasicMaterial; private shadeSoft: THREE.MeshBasicMaterial;
  private bldMat: THREE.MeshBasicMaterial;
  private clouds: SkyCloud[] = [];
  private tmp = new THREE.Vector3(); private tmp2 = new THREE.Vector3(); private cp = new THREE.Vector3();
  private PONDC = {
    gDeep: untone("#2a9cc8"), gSky: untone("#8ad4ee"), dDeep: untone("#3a84c4"), dSky: untone("#b4ccf2"), hi: untone("#fff8ec"), glint: untone("#fff0c0"),
  };
  constructor() {
    const R = this.root;
    R.position.set(PARK[0], PARK[1], PARK[2]);

    // ---------------- THE LAWN: one soft height field, painted grass
    const xs = range(-240, 240, -16, 16, 0.25), zs = range(-150, 45, -18, 14, 0.25);
    const lawn = new THREE.Mesh(grid(xs, zs, lawnH, lawnCol, LAWN_TILE), hm("slLawnPaint", { color: "#ffffff", vertexColors: true, map: lawnTex() }));
    lawn.receiveShadow = true; lawn.frustumCulled = false; R.add(lawn);

    // ---------------- THE PATH: a smooth gravel ribbon with feathered edges (NOINK)
    {
      const curve = new THREE.CatmullRomCurve3(H.pathPts.map(([x, z]) => new THREE.Vector3(x, 0, z)), false, "centripetal");
      const L = curve.getLength(), N = Math.ceil(L / 0.3), A = 6, W = H.pathW * 1.35;
      const pos: number[] = [], uv: number[] = [], cc: number[] = [], idx: number[] = [], gc = col("#f2e4c8");
      for (let i = 0; i <= N; i++) {
        const u = i / N, p = curve.getPointAt(u), t = curve.getTangentAt(u), nl = Math.hypot(t.z, t.x) || 1, nx = -t.z / nl, nz = t.x / nl;
        for (let a = 0; a <= A; a++) {
          const s = a / A - 0.5, x = p.x + nx * s * W, z = p.z + nz * s * W;
          pos.push(x, lawnH(x, z) + 0.014, z); uv.push(a / A, (u * L) / PATH_TILE); cc.push(gc.r, gc.g, gc.b);
        }
      }
      for (let i = 0; i < N; i++) for (let a = 0; a < A; a++) { const k = i * (A + 1) + a, k2 = k + A + 1; idx.push(k, k2, k + 1, k + 1, k2, k2 + 1); }
      const pm = hm("slGravelPath", { color: "#ffffff", vertexColors: true, map: gravelTex(), transparent: true, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -1, polygonOffsetUnits: -2 });
      const path = new THREE.Mesh(upGeo(pos, uv, cc, idx), pm); path.layers.set(NOINK); path.receiveShadow = true; path.renderOrder = 1; path.frustumCulled = false; R.add(path);
    }

    // ---------------- materials
    const crownMat = rimMat("slCrown", { color: "#ffffff", vertexColors: true, map: leafTex(), rim: 1.5, trans: 0.42, rimCol: "#ffb468", transCol: "#d8ff70" });
    const bushMat = rimMat("slBushLeaf", { color: "#ffffff", vertexColors: true, map: leafTex(), rim: 1.3, trans: 0.38, rimCol: "#ffb468", transCol: "#d8ff70" });
    const bushFlMat = rimMat("slBushFl", { color: "#ffffff", vertexColors: true, map: leafTex(true), rim: 1.3, trans: 0.38, rimCol: "#ffb468", transCol: "#d8ff70" });
    const trunkMat = hm("slTrunk", { color: "#ffffff", vertexColors: true, map: barkTex() });
    const M = (k: string) => hm("sl" + k, { color: "#ffffff", vertexColors: true });
    const B = new Bat(), BN = new Bat();   // BN: the NOINK dots (blossoms, lily flowers)

    // ---------------- THE TREES (thick short flared trunks + round lumpy crowns)
    H.trees.forEach(([x, z, cr, tr], ti) => {
      const y = lawnH(x, z), th = cr * 1.25, rr = rng(ti * 17 + 3);
      const prof = [[tr * 1.55, 0], [tr * 1.25, 0.12], [tr * 1.06, 0.4], [tr * 0.96, th * 0.6], [tr * 0.88, th]].map(([a, b]) => new THREE.Vector2(a, b));
      const tg = new THREE.LatheGeometry(prof, 28); tg.applyMatrix4(TRS(x, y - 0.05, z, rr() * 6));
      B.add(tint(tg, y, y + th, col(P.trunkDk), col(P.trunk), col("#a8744a"), 2, 1.4), trunkMat);
      // crowns stay compact sideways; the one nearest THE SUN's line of sight (TREES[4]) leans its crown away from it (C3turn: the disc stays clear)
      const cy = y + cr * 1.75, ox = ti === 4 ? 0.7 : 0;
      const parts: [number, number, number, number][] = [[0, 0, 0, cr * 0.78], [0, cr * 0.55, 0.1 * cr, cr * 0.55]];
      for (let j = 0; j < 5; j++) { const a = (j / 5) * TAU + rr() * 0.7; parts.push([Math.cos(a) * cr * 0.48, (rr() - 0.55) * cr * 0.45, Math.sin(a) * cr * 0.42, cr * (0.48 + 0.1 * rr())]); }
      parts.forEach(([dx, dy, dz, pr], j) => {
        const g = ball(pr, pr * 0.94, pr, ti * 11 + j, TRS(x + ox + dx, cy + dy, z + dz, rr() * 6), 0.06);
        B.add(tint(g, cy - cr * 0.9, cy + cr * 1.05, col("#2f7a44"), col(P.crown), col(P.crownHi), 6, 3, 0.05, ti * 5 + j), crownMat);
      });
    });
    // the far TREE LINE: round crowns at ~40-52 m (cool hazy greens), low under the sun so the dome + the disc stay clear
    {
      const r = rng(2026);
      for (let x = -150; x <= 150; x += 3.2 + r() * 2.4) {
        const z = -40 - r() * 12, nearSun = Math.exp(-Math.pow((x + 4) / 16, 2)), cr = (2.1 + r() * 1.5) * (1 - 0.45 * nearSun), y = lawnH(x, z);
        const g = ball(cr * 1.15, cr, cr, 900 + Math.round(x * 10), TRS(x, y + cr * 0.45, z), 0.05, 24);
        B.add(tint(g, y, y + cr * 1.45, col("#4a8a6a"), col("#62a070"), col("#9cc878"), 4, 2, 0.06, Math.round(x * 7)), M("TreeLine"));
      }
    }

    // ---------------- THE BUSHES (all but [0])
    H.bushes.forEach(([x, z, r], i) => { if (i > 0) bushInto(B, i === 2 || i === 4 ? bushFlMat : bushMat, x, lawnH(x, z), z, r, i + 1); });

    // ---------------- THE FLOWER BEDS (border stones, soil, a leafy mound, round blossoms)
    const FL = [[P.flA, P.flC], [P.flB, P.flD], [P.flD, P.flC], [P.flA, P.flB]];
    H.beds.forEach(([x, z, r], bi) => {
      const y = lawnH(x, z), rr = rng(bi * 13 + 7), ns = Math.max(10, Math.round((TAU * r) / 0.22));
      for (let k = 0; k < ns; k++) { const a = (k / ns) * TAU; B.sph(M("Stone"), TRS(x + Math.cos(a) * r, y + 0.04, z + Math.sin(a) * r, a, 0, 0, [0.12, 0.08, 0.1]), 16, k % 3 === 0 ? "#d8d0c4" : k % 3 === 1 ? "#c8beb2" : "#e2dace"); }
      B.sph(M("Soil"), TRS(x, y - 0.02, z, 0, 0, 0, [r * 0.97, 0.13, r * 0.97]), 32, "#7a5238");
      const mg = lump(r * 0.84, 0.3, r * 0.84, bi * 3 + 1, 0.05, 36, true); mg.applyMatrix4(TRS(x, y + 0.04, z));
      B.add(tint(mg, y, y + 0.36, col(P.bushDk), col(P.bush), col(P.bushHi), 3, 1.5), bushMat);
      const nb = Math.round(40 * r * r + 18);
      for (let k = 0; k < nb; k++) {
        const a = rr() * TAU, d = Math.sqrt(rr()) * r * 0.78, px = x + Math.cos(a) * d, pz = z + Math.sin(a) * d;
        const py = y + 0.04 + 0.3 * Math.sqrt(Math.max(0, 1 - (d / (r * 0.84)) ** 2)) + 0.015, s = 0.05 + 0.025 * rr();
        BN.sph(M("Blossom"), TRS(px, py, pz, 0, 0, 0, [s, s * 0.8, s]), 12, FL[bi % 4][k % 3 === 2 ? 1 : 0]);
        if (k % 2 === 0) BN.sph(M("Blossom"), TRS(px, py + s * 0.7, pz + s * 0.25, 0, 0, 0, s * 0.35), 8, "#ffe27a");
      }
    });

    // ---------------- THE POND: round rim stones + lily pads + lily flowers
    const [px, , pz] = H.pond, pr = H.pondR, py = lawnH(px, pz);
    {
      const ns = Math.round((TAU * pr) / 0.4), r = rng(66);
      for (let k = 0; k < ns; k++) {
        const a = (k / ns) * TAU + r() * 0.03, s = 0.2 + 0.06 * r();
        B.sph(M("Stone"), TRS(px + Math.cos(a) * (pr + 0.06), py + 0.04, pz + Math.sin(a) * (pr + 0.06), a, 0, 0, [s * 0.9, s * 0.48, s * 1.05]), 18, ["#d4ccc0", "#c4bab0", "#e0d8cc", "#bcb4aa"][k % 4]);
      }
      const pads: [number, number, number][] = [[-0.9, 0.6, 0.32], [0.5, 0.9, 0.28], [1.2, -0.3, 0.34], [-0.2, -1.1, 0.3], [-1.5, -0.4, 0.26], [0.9, 1.6, 0.24], [-0.6, 1.5, 0.27]];
      pads.forEach(([dx, dz, s], k) => {
        const g = new THREE.CircleGeometry(s, 28, 0.35, TAU - 0.7); g.rotateX(-Math.PI / 2); g.applyMatrix4(TRS(px + dx, py + 0.045, pz + dz, k * 1.7));
        B.add(g, M("Lily"), undefined, k % 2 ? P.lily : "#6cc85c");
        if (k % 2 === 0) {
          const fx = px + dx + 0.04, fz = pz + dz - 0.02;
          for (let j = 0; j < 6; j++) { const a = (j / 6) * TAU; BN.sph(M("Blossom"), TRS(fx + Math.cos(a) * 0.06, py + 0.1, fz + Math.sin(a) * 0.06, a, 0, 0, [0.07, 0.05, 0.05]), 12, j % 2 ? P.lilyFlower : "#ffd0e0"); }
          BN.sph(M("Blossom"), TRS(fx, py + 0.13, fz, 0, 0, 0, 0.045), 10, "#ffe27a");
        }
      });
    }

    // ---------------- THE SKYLINE (pastel rounded towers + domes; NOINK, self-lit, hazy feet)
    this.bldMat = new THREE.MeshBasicMaterial({ color: "#ffffff", vertexColors: true, map: winTex(), fog: true, toneMapped: false });
    {
      const r = rng(77), BG = new Bat(), cols = ["#ffc4b0", "#b4c8ff", "#ffdc94", "#d4b4f0", "#ffb8d0", "#a8e4d4"], warm = col("#ffe8c0"), haze = col("#ffd8c0");
      const add = (g0: THREE.BufferGeometry, base: string, h: number, su: number, sv: number) => {
        const g = g0.index ? g0.toNonIndexed() : g0; g.computeVertexNormals();
        const p = g.getAttribute("position") as THREE.BufferAttribute, n = g.getAttribute("normal") as THREE.BufferAttribute, ca = new Float32Array(p.count * 3), bc = col(base);
        let ymin = Infinity; for (let i = 0; i < p.count; i++) ymin = Math.min(ymin, p.getY(i));
        for (let i = 0; i < p.count; i++) {
          const nx = n.getX(i), ny = n.getY(i), yy = p.getY(i) - ymin;
          _c.copy(bc).multiplyScalar(0.86 + 0.1 * Math.max(0, ny)).lerp(warm, 0.42 * Math.max(0, -nx) + 0.2 * Math.max(0, ny));
          _c.lerp(haze, 0.4 * (1 - smooth(yy / Math.max(4, h * 0.6))));
          ca.set([_c.r, _c.g, _c.b], i * 3);
        }
        g.setAttribute("color", new THREE.BufferAttribute(ca, 3));
        const uv = g.getAttribute("uv") as THREE.BufferAttribute; if (uv) for (let i = 0; i < uv.count; i++) uv.setXY(i, uv.getX(i) * su, uv.getY(i) * sv);
        BG.add(g, this.bldMat);
      };
      const sunX = -5.5;
      for (let x = -120, i = 0; x <= 120; x += 5.5 + r() * 4.5, i++) {
        const z = H.skylineZ - 2 - r() * 22, nearSun = Math.exp(-Math.pow((x - sunX * (-z / 75)) / 11, 2));
        const hMax = 8 + 11 * (1 - nearSun) * (0.55 + 0.45 * Math.sin(x * 0.07 + 1.3) ** 2), h = Math.max(4.5, hMax * (0.6 + 0.4 * r())), w = 1.8 + r() * 2.2;
        const type = Math.floor(r() * 4), c = cols[i % cols.length], y = lawnH(x, z) - 0.5;
        if (type === 0 || h > 13) add(new THREE.LatheGeometry(towerProf(w, h), 32).applyMatrix4(TRS(x, y, z)), c, h, Math.max(1, Math.round((TAU * w) / 12.8)), h / 12.8);
        else if (type === 1) {
          add(new THREE.LatheGeometry(towerProf(w * 1.25, h * 0.55, 0.5), 32).applyMatrix4(TRS(x, y, z)), c, h, Math.max(1, Math.round((TAU * w) / 10)), (h * 0.55) / 12.8);
          add(new THREE.LatheGeometry(towerProf(w * 0.7, h * 0.5), 28).applyMatrix4(TRS(x, y + h * 0.5, z)), cols[(i + 2) % cols.length], h, 1, (h * 0.5) / 12.8);
        } else if (type === 2) {
          add(new THREE.CylinderGeometry(w * 1.1, w * 1.1, h, 32, 1, false).applyMatrix4(TRS(x, y + h / 2, z, 0, 0, 0, [1.3, 1, 0.8])), c, h, 2, h / 12.8);
          add(new THREE.SphereGeometry(w * 1.1, 32, 12, 0, TAU, 0, Math.PI / 2).applyMatrix4(TRS(x, y + h, z, 0, 0, 0, [1.3, 0.8, 0.8])), c, h, 0.01, 0.01);
        } else {
          add(new THREE.CylinderGeometry(w * 1.8, w * 1.8, h * 0.4, 40, 1, false).applyMatrix4(TRS(x, y + h * 0.2, z)), c, h, 3, (h * 0.4) / 12.8);
          add(new THREE.SphereGeometry(w * 1.6, 40, 14, 0, TAU, 0, Math.PI / 2).applyMatrix4(TRS(x, y + h * 0.4, z)), cols[(i + 3) % cols.length], h, 0.01, 0.01);
          add(new THREE.SphereGeometry(w * 0.3, 16, 10).applyMatrix4(TRS(x, y + h * 0.4 + w * 1.62, z)), "#ffe8a0", h, 0.01, 0.01);
        }
      }
      // the big round DOME low under the sun (the sun sits "over the skyline")
      { const x = sunX * 1.06, z = H.skylineZ - 10, y = lawnH(x, z) - 0.5, w = 5.2;
        add(new THREE.CylinderGeometry(w, w, 3.2, 48, 1, false).applyMatrix4(TRS(x, y + 1.6, z)), P.bldC, 8, 6, 0.25);
        add(new THREE.SphereGeometry(w * 0.92, 48, 16, 0, TAU, 0, Math.PI / 2).applyMatrix4(TRS(x, y + 3.2, z, 0, 0, 0, [1, 0.7, 1])), "#ffc8d8", 8, 0.01, 0.01);
        add(new THREE.SphereGeometry(0.45, 16, 10).applyMatrix4(TRS(x, y + 3.2 + w * 0.92 * 0.7 + 0.35, z)), "#ffe8a0", 8, 0.01, 0.01); }
      for (const m of BG.build(R, false, NOINK)) { m.receiveShadow = false; m.renderOrder = -0.2; }
    }

    // ---------------- build the inked + NOINK batches
    for (const m of B.build(R, false)) m.castShadow = false;
    for (const m of BN.build(R, false, NOINK)) m.castShadow = false;

    // ---------------- THE BUSH (its own group: squash + jiggle on bushWobble, pivot at its foot)
    {
      const [bx, bz, br] = H.bushes[0], BB = new Bat();
      bushInto(BB, bushMat, 0, 0, 0, br, 1);
      BB.build(this.bush, false); this.bush.position.set(bx, lawnH(bx, bz), bz); R.add(this.bush);
    }

    // ---------------- DAISIES (tiny round flowers in soft drifts on the lawn, tilted a little toward the lens; NOINK)
    {
      const r = rng(99), BD = new Bat(), keep = [BEAN_SPOT, PAL_TOSS, PAL_NEAR], dm = hm("slDaisy", { color: "#ffffff", map: daisyTex(), alphaTest: 0.5, side: THREE.DoubleSide });
      let n = 0;
      for (let tries = 0; n < 520 && tries < 8000; tries++) {
        const x = (r() * 2 - 1) * 16, z = 12 - r() * 26;
        if (keep.some((k) => Math.hypot(x - k[0], z - k[2]) < 0.7)) continue;
        if (Math.hypot(x - px, z - pz) < pr + 0.5) continue;
        if (H.beds.some(([bx, bz, br]) => Math.hypot(x - bx, z - bz) < br + 0.2) || H.bushes.some(([bx, bz, br]) => Math.hypot(x - bx, z - bz) < br + 0.1)) continue;
        let dp = 1e9;
        for (let i = 0; i < H.pathPts.length - 1; i++) { const [x0, z0] = H.pathPts[i], [x1, z1] = H.pathPts[i + 1], vx = x1 - x0, vz = z1 - z0, tt = cl01(((x - x0) * vx + (z - z0) * vz) / (vx * vx + vz * vz)); dp = Math.min(dp, Math.hypot(x - x0 - vx * tt, z - z0 - vz * tt)); }
        if (dp < H.pathW * 0.75) continue;
        if (vn(x * 0.4 + 5, z * 0.4) < 0.45) continue;
        const s = 0.045 + 0.03 * r(), g = new THREE.PlaneGeometry(2 * s, 2 * s); g.rotateX(-Math.PI / 2 + 0.6); g.applyMatrix4(TRS(x, lawnH(x, z) + 0.02 + s * 0.4, z, (r() - 0.5) * 0.6));
        BD.add(g, dm); n++;
      }
      for (const m of BD.build(R, false, NOINK)) m.castShadow = false;
    }

    // ---------------- SHADE BLOBS: long soft ellipses toward the lens ("golden") <-> soft round contact shade ("shade")
    this.shadeGold = new THREE.MeshBasicMaterial({ color: "#2c4a66", map: blobTex(), transparent: true, depthWrite: false, opacity: 0, polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -4 });
    this.shadeSoft = new THREE.MeshBasicMaterial({ color: "#34506e", map: blobTex(), transparent: true, depthWrite: false, opacity: 0, polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -4 });
    {
      const BG = new Bat(), BS = new Bat();
      const blob = (Bt: Bat, mat: THREE.Material, cx: number, cz: number, hx: number, hz: number) => {
        const g = new THREE.PlaneGeometry(2 * hx, 2 * hz, 10, 10); g.rotateX(-Math.PI / 2);
        const p = g.getAttribute("position") as THREE.BufferAttribute;
        for (let i = 0; i < p.count; i++) { const x = p.getX(i) + cx, z = p.getZ(i) + cz; p.setXYZ(i, x, lawnH(x, z) + 0.02, z); }
        g.computeVertexNormals(); Bt.add(g, mat);
      };
      const obj: [number, number, number, number][] = [];   // [x, z, radius, long-shade length]
      H.trees.forEach(([x, z, cr]) => obj.push([x, z, cr * 0.95, cr * 2.6]));
      H.bushes.forEach(([x, z, r]) => obj.push([x, z, r * 1.05, r * 2.4]));
      H.beds.forEach(([x, z, r]) => obj.push([x, z, r * 1.0, r * 1.2]));
      for (const [x, z, r, L] of obj) { blob(BG, this.shadeGold, x + 0.05 * L, z + L * 0.42, r * 1.05, L * 0.55 + r * 0.45); blob(BS, this.shadeSoft, x, z + r * 0.15, r * 1.2, r * 1.2); }
      for (const m of [...BG.build(R, false, NOINK), ...BS.build(R, false, NOINK)]) { m.castShadow = false; m.receiveShadow = false; m.renderOrder = 2; }
    }

    // ---------------- THE POND surface (self-lit)
    this.pondMat = new THREE.ShaderMaterial({
      uniforms: {
        uDeep: { value: new THREE.Color() }, uSky: { value: new THREE.Color() }, uHi: { value: this.PONDC.hi.clone() }, uGlint: { value: this.PONDC.glint.clone() },
        uSunDir: { value: new THREE.Vector3(0, 0.15, -1).normalize() }, uC: { value: new THREE.Vector2(PARK[0] + px, PARK[2] + pz) }, uR: { value: pr },
        uPh: { value: 0 }, uGlintK: { value: 1 }, fogColor: { value: new THREE.Color("#ffc8a0") }, fogNear: { value: 30 }, fogFar: { value: 330 },
      },
      vertexShader: POND_VS, fragmentShader: POND_FS, fog: false,
    });
    const pond = new THREE.Mesh(new THREE.CircleGeometry(pr + 0.05, 64), this.pondMat); pond.rotation.x = -Math.PI / 2; pond.position.set(px, py + 0.025, pz); R.add(pond);

    // ---------------- THE SKY CLOUDS (painted cumulus, gold <-> day crossfade; camera-facing)
    const gold = { lit: "#fff2dc", mid: "#ffc8a8", shade: "#c8a8d0" }, day = { lit: "#ffffff", mid: "#e6eaf8", shade: "#c4cdec" };
    const CL: [number, number, number, number, number][] = [
      // [bearing deg (world, atan2(z, x)), elevation deg, distance, width m, seed]
      [232, 14, 300, 92, 1], [247, 25, 320, 80, 2], [300, 17, 300, 96, 3], [314, 7, 280, 78, 4], [328, 21, 300, 86, 5], [214, 9, 290, 74, 6],
      [283, 31, 340, 88, 7], [342, 12, 280, 80, 8], [200, 21, 300, 80, 9], [258, 40, 360, 92, 10], [222, 30, 320, 80, 11],
    ];
    for (const [b, e, d, w, s] of CL) {
      const br = (b * Math.PI) / 180, er = (e * Math.PI) / 180, c = new THREE.Vector3(Math.cos(br) * Math.cos(er) * d, 1.4 + Math.sin(er) * d, Math.sin(br) * Math.cos(er) * d + 1);
      const sc: SkyCloud = { m: [], mats: [], w };
      for (const pal of [gold, day]) {
        const mat = new THREE.MeshBasicMaterial({ map: cloudHD(60 + s, pal), transparent: true, depthWrite: false, fog: false });
        const m = new THREE.Mesh(new THREE.PlaneGeometry(w, w / 2), mat); m.position.copy(c); m.layers.set(NOINK); m.renderOrder = -0.5; m.frustumCulled = false;
        R.add(m); sc.m.push(m); sc.mats.push(mat);
      }
      this.clouds.push(sc);
    }

    // ---------------- THE SUN DISC + THE CLOUD (body + additive silver rim): camera-facing, NOINK
    this.sunMat = new THREE.MeshBasicMaterial({ map: sunDiscTex(), transparent: true, depthWrite: false, fog: false, toneMapped: false });
    this.sun = new THREE.Mesh(new THREE.PlaneGeometry(2, 2), this.sunMat); this.sun.layers.set(NOINK); this.sun.renderOrder = 1; this.sun.frustumCulled = false; R.add(this.sun);
    this.cloudMat = new THREE.MeshBasicMaterial({ map: theCloudTex(), transparent: true, depthWrite: false, fog: false, toneMapped: false });
    this.cloud = new THREE.Mesh(new THREE.PlaneGeometry(1.6, 1), this.cloudMat); this.cloud.layers.set(NOINK); this.cloud.renderOrder = 2; this.cloud.frustumCulled = false; R.add(this.cloud);
    this.rimMat = new THREE.MeshBasicMaterial({ map: theCloudRimTex(), transparent: true, depthWrite: false, fog: false, toneMapped: false, blending: THREE.AdditiveBlending });
    this.rim = new THREE.Mesh(new THREE.PlaneGeometry(1.6, 1), this.rimMat); this.rim.layers.set(NOINK); this.rim.renderOrder = 3; this.rim.frustumCulled = false; R.add(this.rim);
  }

  update(_id: number, t: number, f: number, cam?: THREE.Camera) {
    const D = dusk(t), s = sunDiscPt(t), c = cloudPt(t), Cl = cloudAt(t);
    const lp = this.tmp.set(s[0] - PARK[0], s[1] - PARK[1], s[2] - PARK[2]);
    this.sun.position.copy(lp);
    this.cloud.position.set(c[0] - PARK[0], c[1] - PARK[1], c[2] - PARK[2]); this.rim.position.copy(this.cloud.position);
    if (cam) {
      this.cp.copy(cam.position).sub(this.root.position);
      this.sun.quaternion.copy(cam.quaternion); this.sun.scale.setScalar(this.cp.distanceTo(lp) * Math.tan((SUN_R_DEG * Math.PI) / 180));
      // THE CLOUD: 1 texture px = 1/37 deg (its big middle lobe = 5.7 deg radius: covers the 2.3 deg disc with lots to spare; ~23 x 13 deg overall)
      const cs = 2 * this.cp.distanceTo(this.cloud.position) * Math.tan((8.6 * Math.PI) / 180);
      this.cloud.quaternion.copy(cam.quaternion); this.cloud.scale.setScalar(cs);
      this.rim.quaternion.copy(cam.quaternion); this.rim.scale.setScalar(cs);
      // sky clouds: camera-facing; fade out of THIS frame's top-left WATERMARK corner + the hook band (0-75 + the loop tail 732-762)
      const pc = cam as THREE.PerspectiveCamera, hk = f < 61 ? 1 : f < 75 ? 1 - smooth((f - 61) / 14) : f >= 732 ? smooth((f - 732) / 30) : 0;
      for (const C of this.clouds) {
        const m0 = C.m[0], p = this.tmp2.copy(m0.position).add(this.root.position).project(cam), d = this.cp.distanceTo(m0.position);
        const rv = (C.w * 0.5) / (d * Math.tan(((pc.fov ?? 50) * Math.PI) / 360)), rh = rv / (pc.aspect ?? 0.5625);
        const inX = 1 - THREE.MathUtils.smoothstep(p.x - rh * 0.8, -0.3, -0.05), inY = THREE.MathUtils.smoothstep(p.y + rv * 0.35, 0.45, 0.65);
        const inHook = hk * THREE.MathUtils.smoothstep(p.y + rv * 0.35, 0.2, 0.4);
        const op = p.z < 1 ? (1 - inX * inY) * (1 - inHook) : 0;
        for (const m of C.m) m.quaternion.copy(cam.quaternion);
        C.mats[0].opacity = op * (1 - D); C.mats[1].opacity = op * D;
        C.m[0].visible = C.mats[0].opacity > 0.003; C.m[1].visible = C.mats[1].opacity > 0.003;
      }
    }
    // THE CLOUD: a soft lilac body (warmer while the sun still lights its edge), the silver rim where it hides the sun
    this.cloud.visible = Cl.op > 0.003; this.cloudMat.opacity = Cl.op;
    this.cloudMat.color.set("#fff2ea").lerp(col("#f2f2ff"), D);
    const rk = Cl.op * (0.35 + 0.65 * Cl.rim);
    this.rim.visible = rk > 0.003; this.rimMat.color.setRGB(1.9 * rk, 1.85 * rk, 1.75 * rk);
    // shade blobs: long soft shade in the sun, soft round contact shade under the cloud
    this.shadeGold.opacity = 0.34 * (1 - D); this.shadeSoft.opacity = 0.26 * D;
    // the skyline keeps its own far light (a touch cooler + paler under the cloud's shade)
    this.bldMat.color.set("#ffffff").lerp(col("#e8ecfa"), 0.6 * D);
    // THE POND
    const S = this.PONDC, u = this.pondMat.uniforms;
    (u.uDeep.value as THREE.Color).copy(S.gDeep).lerp(S.dDeep, D); (u.uSky.value as THREE.Color).copy(S.gSky).lerp(S.dSky, D);
    u.uPh.value = cyc(f, 0.2); u.uGlintK.value = 1.4 * (1 - D);
    if (cam) (u.uSunDir.value as THREE.Vector3).set(s[0], s[1], s[2]).sub(cam.position).normalize();
    for (let o: THREE.Object3D | null = this.root; o; o = o.parent) if ((o as THREE.Scene).isScene) {
      const fg = (o as THREE.Scene).fog as THREE.Fog | null;
      if (fg) { (u.fogColor.value as THREE.Color).copy(fg.color); u.fogNear.value = fg.near; u.fogFar.value = fg.far; }
      break;
    }
    // THE BUSH: squash + jiggle on the bonk, a loop-safe sway otherwise
    const w = bushWobble(t);
    this.bush.scale.set(1 + 0.12 * w, 1 - 0.14 * w, 1 + 0.12 * w);
    this.bush.rotation.z = 0.015 * cycSin(f, 2) + 0.05 * w;
  }
}
