// OWNER: agent b (interior). INSIDE BEAN'S EYE: the raised anatomy on the RETINA (all WORLD coordinates; body.ts owns the groups):
//   RetinaVessels: the OPTIC DISC (a pale glowing domed plug at story OPTIC_L, the bright cup at its centre) + the raised
//     red ARTERIES and darker plum VEINS fanning out of it: the upper + lower temporal ARCADES sweep round the picture's rim
//     (radius >= 2.3 round the optical axis: the centre of the cinema screen + the FOVEA stay clear for the shadow puppets),
//     the nasal branches run off +x; side twigs thin out toward the centre and stop short of it. Half-tubes with a skirt
//     sunk into the wall (survives a faceted shell), wet gloss, the world ink pass outlines them.
//   Capillary: THE glassy pink tube on story capPoint (inner radius CAP_R, a 2 cm wall): near wall clear (low alpha
//     face-on, so the cells' faces read through it), fresnel-thick edges, a pixel-constant ink contour on its silhouette
//     (glass lives on NOINK, so it draws its own), a faint endothelial cobble pattern (it reads as a living wall), long wet
//     highlight streaks, a warm inner glow behind the cells; at both ends it swells into an opaque feeding arteriole (right,
//     joining the upper arcade) and a draining venule (left), which sink into the retina wall beyond the picture.
import * as THREE from "three";
import { EYE, EYE_C, EYE_R, OPTIC_L, CAP_LEN, CAP_R, capPoint } from "./story";
import { Batch } from "./body_mat";
import { NOINK } from "../bridge/ink";
import { ctex } from "../bridge/paint";
import { twoTone } from "../bridge/shade";

const V = (x: number, y: number, z: number) => new THREE.Vector3(x, y, z);
/** the shell centre (world) */
export const SHELL_C = V(EYE[0] + EYE_C[0], EYE[1] + EYE_C[1], EYE[2] + EYE_C[2]);
/** a retina chart point (x, y LOCAL to EYE, on the back of the dome) -> world, at radius rr from the shell centre */
const onWall = (x: number, y: number, rr = EYE_R) => {
  const dx = x - EYE_C[0], dy = y - EYE_C[1], q = Math.max(0.01, rr * rr - dx * dx - dy * dy);
  return V(EYE[0] + x, EYE[1] + y, EYE[2] + EYE_C[2] - Math.sqrt(q));
};
const inward = (p: THREE.Vector3) => SHELL_C.clone().sub(p).normalize();
/** the optic disc centre on the chart */
const D2: [number, number] = [OPTIC_L[0], OPTIC_L[1]];
const DISC_R = 0.5;
/** the puppet zone: no vessel within this radius of the optical axis (except inside the disc itself) */
const CLEAR_R = 2.32;

// ---------------- geometry: a vessel = a half tube on the wall with a skirt sunk into it ----------------
/** sweep a vessel along wall points (world) with a radius per point; full = a whole round tube (ends lifting off the wall) */
const vesselGeo = (pts: THREE.Vector3[], rad: number[], full = false, ring = 14) => {
  const n = pts.length, pos: number[] = [], idx: number[] = [];
  const prof: [number, number, number][] = [];   // [cos, sin, skirt depth (m, fixed: not scaled with the radius)]
  if (full) for (let j = 0; j < ring; j++) { const a = (j / ring) * Math.PI * 2; prof.push([Math.cos(a), Math.sin(a), 0]); }
  else {
    prof.push([1, 0, 0.07]);
    for (let j = 0; j <= ring; j++) { const a = (j / ring) * Math.PI; prof.push([Math.cos(a), Math.sin(a), 0]); }
    prof.push([-1, 0, 0.07]);
  }
  const m = prof.length;
  for (let i = 0; i < n; i++) {
    const p = pts[i], T = pts[Math.min(n - 1, i + 1)].clone().sub(pts[Math.max(0, i - 1)]).normalize(), N = inward(p);
    const R = new THREE.Vector3().crossVectors(T, N).normalize(), U = new THREE.Vector3().crossVectors(R, T).normalize(), r = rad[i];
    for (const [c, s, sk] of prof) {
      const u = sk > 0 ? -sk : s * r;
      pos.push(p.x + R.x * c * r + U.x * u, p.y + R.y * c * r + U.y * u, p.z + R.z * c * r + U.z * u);
    }
  }
  const mm = full ? m : m - 1;
  for (let i = 0; i < n - 1; i++) for (let j = 0; j < mm; j++) {
    const a = i * m + j, b = i * m + ((j + 1) % m), c = (i + 1) * m + j, d = (i + 1) * m + ((j + 1) % m);
    idx.push(a, c, b, b, c, d);
  }
  // round end caps (a small dome) so no open tube mouth ever shows
  const cap = (i: number, dir: number) => {
    const p = pts[i], T = pts[Math.min(n - 1, i + 1)].clone().sub(pts[Math.max(0, i - 1)]).normalize().multiplyScalar(dir), N = inward(p);
    const R = new THREE.Vector3().crossVectors(T, N).normalize(), U = new THREE.Vector3().crossVectors(R, T).normalize(), r = rad[i];
    const base = pos.length / 3, K = 4;
    for (let k = 1; k <= K; k++) {
      const b = (k / K) * Math.PI / 2, rr = Math.cos(b) * r, ax = Math.sin(b) * r;
      for (const [c, s] of prof) { const u = full ? s * rr : Math.max(0, s) * rr; pos.push(p.x + T.x * ax + R.x * c * rr + U.x * u, p.y + T.y * ax + R.y * c * rr + U.y * u, p.z + T.z * ax + R.z * c * rr + U.z * u); }
    }
    const ring0 = i * m;
    for (let k = 0; k < K; k++) {
      const A = k === 0 ? ring0 : base + (k - 1) * m, B = base + k * m;
      for (let j = 0; j < mm; j++) {
        const a = A + j, b = A + ((j + 1) % m), c = B + j, d = B + ((j + 1) % m);
        if (dir > 0) idx.push(a, c, b, b, c, d); else idx.push(a, b, c, b, d, c);
      }
    }
  };
  cap(n - 1, 1); cap(0, -1);
  const g = new THREE.BufferGeometry(); g.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3)); g.setIndex(idx); g.computeVertexNormals();
  return g;
};
/** a smooth chart path (CatmullRom through chart points) sampled every ~6 cm, kept out of the puppet zone, lifted onto the wall */
const chartPath = (cp: [number, number][], rr: (u: number) => number, keepOut = true) => {
  const c = new THREE.CatmullRomCurve3(cp.map(([x, y]) => V(x, y, 0)), false, "centripetal"), L = c.getLength(), n = Math.max(6, Math.ceil(L / 0.06));
  const pts: THREE.Vector3[] = [], rad: number[] = [];
  for (let i = 0; i <= n; i++) {
    const u = i / n, p = c.getPointAt(u);
    let x = p.x, y = p.y;
    const r = Math.hypot(x, y), dd = Math.hypot(x - D2[0], y - D2[1]);
    // a SMOOTH push out of the puppet zone (no kinks): full strength once clear of the disc
    if (keepOut && r < CLEAR_R) { const w = Math.min(1, Math.max(0, (dd - DISC_R * 0.6) / (DISC_R * 0.9))), k = (r + (CLEAR_R - r) * w * w * (3 - 2 * w)) / Math.max(r, 1e-3); x *= k; y *= k; }
    const rv = rr(u);
    pts.push(onWall(x, y, EYE_R - 0.012)); rad.push(rv);
  }
  return { pts, rad };
};
const taper = (r0: number, r1: number, e = 1) => (u: number) => r0 + (r1 - r0) * Math.pow(u, e);

// ---------------- the vessel tree (chart coordinates, LOCAL x/y to EYE) ----------------
type VPath = { cp: [number, number][]; r0: number; r1: number; vein: boolean };
const ART: [number, number][][] = [
  // upper temporal arcade (round the top of the picture toward -x)
  [[D2[0] + 0.05, D2[1] + 0.06], [2.36, 0.3], [2.58, 1.12], [2.2, 2.05], [1.35, 2.75], [0.2, 3.1], [-1.1, 3.15], [-2.3, 2.8], [-3.3, 2.15], [-4.0, 1.5]],
  // lower temporal arcade
  [[D2[0] + 0.05, D2[1] - 0.06], [2.36, -0.8], [2.52, -1.6], [2.0, -2.45], [1.05, -3.0], [-0.2, -3.25], [-1.5, -3.15], [-2.65, -2.65], [-3.55, -1.95], [-4.1, -1.2]],
  // nasal: up, straight, down (off +x)
  [[D2[0] + 0.04, D2[1] + 0.05], [2.4, 0.15], [3.05, 0.62], [3.85, 1.25], [4.6, 1.75]],
  [[D2[0] + 0.05, D2[1]], [2.5, -0.22], [3.4, -0.12], [4.3, 0.02], [5.0, 0.15]],
  [[D2[0] + 0.04, D2[1] - 0.05], [2.42, -0.6], [3.1, -0.98], [3.85, -1.5], [4.6, -2.05]],
];
/** veins run beside the arteries (a little outside + wavier), fatter and darker */
const veinOf = (cp: [number, number][], side: number, seed: number): [number, number][] => cp.map(([x, y], i) => {
  if (i === 0) return [x - 0.02, y - 0.03 * side];
  const r = Math.hypot(x, y) || 1, w = 0.2 + 0.06 * Math.sin(i * 1.9 + seed);
  return [x + (x / r) * w * side, y + (y / r) * w * side + 0.04 * Math.sin(i * 2.3 + seed)];
});
const buildPaths = (): VPath[] => {
  const out: VPath[] = [];
  ART.forEach((cp, k) => {
    const main = k < 2;
    out.push({ cp, r0: main ? 0.085 : 0.062, r1: 0.022, vein: false });
    out.push({ cp: veinOf(cp, k === 1 || k === 4 ? 1 : -1, k * 3.1), r0: main ? 0.105 : 0.075, r1: 0.028, vein: true });
    // side twigs: outward ones long, inward ones short (they stop at the clear zone: chartPath pushes them out)
    const c = new THREE.CatmullRomCurve3(cp.map(([x, y]) => V(x, y, 0)), false, "centripetal");
    const us = main ? [0.22, 0.36, 0.5, 0.63, 0.76, 0.88] : [0.35, 0.62, 0.84];
    us.forEach((u, j) => {
      const p = c.getPointAt(u), T = c.getTangentAt(u), r = Math.hypot(p.x, p.y) || 1;
      const nOut = V(p.x / r, p.y / r, 0), side = j % 2 === 0 ? 1 : -1;
      // a left/right normal of the path; pick the outward one for even twigs, inward (short) for odd twigs
      let nrm = V(-T.y, T.x, 0); if (nrm.dot(nOut) * side < 0) nrm.multiplyScalar(-1);
      const len = side > 0 ? 0.55 + 0.45 * Math.abs(Math.sin(u * 17 + k)) : 0.3, dir = nrm.clone().multiplyScalar(0.8).addScaledVector(T, 0.45 * (j % 3 === 0 ? -1 : 1)).normalize();
      const a: [number, number] = [p.x, p.y], b: [number, number] = [p.x + dir.x * len * 0.5 + nrm.x * 0.05, p.y + dir.y * len * 0.5 + nrm.y * 0.05], e: [number, number] = [p.x + dir.x * len, p.y + dir.y * len];
      out.push({ cp: [a, b, e], r0: main ? 0.045 : 0.036, r1: 0.014, vein: (j + k) % 2 === 1 });
      if (side > 0 && main && j % 2 === 0) {                                    // a second fork on the long outward twigs
        const f: [number, number] = [e[0] + dir.x * 0.35 - T.x * 0.2, e[1] + dir.y * 0.35 - T.y * 0.2];
        out.push({ cp: [b, [(b[0] + f[0]) / 2 + nrm.x * 0.08, (b[1] + f[1]) / 2 + nrm.y * 0.08], f], r0: 0.028, r1: 0.011, vein: (j + k) % 2 === 0 });
      }
    });
  });
  return out;
};

/** the optic disc texture: a pale cream plug, the bright cup at the centre, a pink-orange halo ring + an ink rim */
const discTex = () => ctex("fl_opticdisc", 512, 512, (g) => {
  const c = 256;
  const gr = g.createRadialGradient(c * 1.04, c * 0.98, 0, c, c, 250);
  gr.addColorStop(0, "#fffdf2"); gr.addColorStop(0.28, "#fff3c8"); gr.addColorStop(0.5, "#ffe0a6"); gr.addColorStop(0.8, "#ffc28e"); gr.addColorStop(0.93, "#f39a7c"); gr.addColorStop(1, "#e07a6a");
  g.fillStyle = gr; g.fillRect(0, 0, 512, 512);
  // the cup: a brighter, slightly off-centre oval with a soft edge
  const cu = g.createRadialGradient(c + 18, c - 6, 0, c + 18, c - 6, 92);
  cu.addColorStop(0, "rgba(255,255,255,1)"); cu.addColorStop(0.7, "rgba(255,252,236,0.85)"); cu.addColorStop(1, "rgba(255,248,220,0)");
  g.fillStyle = cu; g.beginPath(); g.ellipse(c + 18, c - 6, 100, 112, 0, 0, Math.PI * 2); g.fill();
  // fine nerve-fibre streaks radiating from the cup
  g.strokeStyle = "rgba(230,170,120,0.18)"; g.lineWidth = 3;
  for (let i = 0; i < 64; i++) { const a = (i / 64) * Math.PI * 2; g.beginPath(); g.moveTo(c + Math.cos(a) * 120, c + Math.sin(a) * 120); g.lineTo(c + Math.cos(a) * 236, c + Math.sin(a) * 236); g.stroke(); }
  // the ink rim
  g.strokeStyle = "#5a2630"; g.lineWidth = 10; g.beginPath(); g.arc(c, c, 247, 0, Math.PI * 2); g.stroke();
});
/** a domed cap on the wall round chart point (cx, cy): radius R (m), dome height h (m) */
const capGeo = (cx: number, cy: number, R: number, h: number) => {
  const rings = 10, seg = 64, P: number[] = [], UV: number[] = [], I: number[] = [];
  for (let i = 0; i <= rings; i++) for (let j = 0; j <= seg; j++) {
    const rr = i / rings, a = (j / seg) * Math.PI * 2, x = cx + Math.cos(a) * rr * R, y = cy + Math.sin(a) * rr * R;
    const lift = h * (1 - rr * rr) + 0.012, p = onWall(x, y, EYE_R - lift);
    P.push(p.x, p.y, p.z); UV.push(0.5 + 0.5 * rr * Math.cos(a), 0.5 + 0.5 * rr * Math.sin(a));
  }
  for (let i = 0; i < rings; i++) for (let j = 0; j < seg; j++) { const a = i * (seg + 1) + j, b = a + 1, c = a + seg + 1, d = c + 1; I.push(a, b, c, b, d, c); }
  const out = new THREE.BufferGeometry(); out.setAttribute("position", new THREE.Float32BufferAttribute(P, 3)); out.setAttribute("uv", new THREE.Float32BufferAttribute(UV, 2)); out.setIndex(I); out.computeVertexNormals();
  return out;
};

/** the RETINA VESSELS + the OPTIC DISC (world geometry; body.ts wobbles the group about SHELL_C) */
export const buildVessels = (root: THREE.Group) => {
  const B = new Batch(0.34);
  for (const v of buildPaths()) {
    const { pts, rad } = chartPath(v.cp, taper(v.r0, v.r1, 0.8));
    B.add(vesselGeo(pts, rad), v.vein ? "#7e1a3c" : "#dc2f3c", "gloss", THREE.DoubleSide);
  }
  B.build(root, false);
  const discM = twoTone(new THREE.MeshPhongMaterial({ color: "#ffffff", map: discTex(), specular: new THREE.Color(0.35, 0.33, 0.3), shininess: 40, emissive: new THREE.Color(0.55, 0.5, 0.42), emissiveMap: discTex(), side: THREE.DoubleSide }));
  const disc = new THREE.Mesh(capGeo(D2[0], D2[1], DISC_R, 0.05), discM); disc.castShadow = false; disc.receiveShadow = false; root.add(disc);
};

// ---------------- THE CAPILLARY ----------------
/** the capillary glass: clear face-on, fresnel-thick at the edges, an ink contour (pixel-constant) on its silhouette, a faint
 *  endothelial cobble pattern, a warmer inner (back-face) wall glowing behind the cells */
const capGlassMat = () => {
  const m = new THREE.MeshPhongMaterial({ color: "#ff9fae", transparent: true, opacity: 1, specular: new THREE.Color(0.12, 0.12, 0.12), shininess: 40, depthWrite: false, side: THREE.DoubleSide, emissive: new THREE.Color("#ff8a9a").multiplyScalar(0.2) });
  m.onBeforeCompile = (sh) => {
    sh.vertexShader = sh.vertexShader.replace("#include <common>", "#include <common>\nvarying vec2 vCu;").replace("#include <uv_vertex>", "#include <uv_vertex>\nvCu = uv;");
    sh.fragmentShader = sh.fragmentShader
      .replace("#include <common>", `#include <common>
        varying vec2 vCu;
        vec2 cH2(vec2 p) { p = vec2(dot(p, vec2(127.1, 311.7)), dot(p, vec2(269.5, 183.3))); return fract(sin(p) * 43758.5453); }
        float cobble(vec2 p) { vec2 i = floor(p), f = fract(p); float d1 = 8.0, d2 = 8.0;
          for (int y = -1; y <= 1; y++) for (int x = -1; x <= 1; x++) { vec2 o = vec2(float(x), float(y)); vec2 r = o + cH2(i + o) * 0.8 + 0.1 - f; float d = dot(r, r);
            if (d < d1) { d2 = d1; d1 = d; } else if (d < d2) d2 = d; }
          return sqrt(d2) - sqrt(d1); }`)
      .replace("#include <dithering_fragment>", `#include <dithering_fragment>
        {
          vec3 Nn = normalize(normal); vec3 Vv = normalize(vViewPosition);
          float ndv = abs(dot(Nn, Vv));
          float fr = pow(1.0 - ndv, 2.4);
          // the endothelial cells: long flat cobbles along the tube (u = along, v = round)
          float cb = cobble(vec2(vCu.x * 72.0, vCu.y * 40.0));
          float seam = 1.0 - smoothstep(0.0, 0.09, cb);
          float a = 0.05 + fr * 0.8 + seam * 0.07;
          vec3 col = gl_FragColor.rgb;
          col = mix(col, col * vec3(0.72, 0.36, 0.44), seam * 0.4);
          if (!gl_FrontFacing) { col = vec3(0.98, 0.52, 0.56) * (0.62 + 0.42 * ndv) * (1.0 - seam * 0.25); a = 0.2 + fr * 0.4; }
          col = mix(col, col * 0.5, fr * 0.55);
          // the ink contour: where the surface turns edge-on (constant ~3 px whatever the distance)
          float w = fwidth(ndv);
          float ink = 1.0 - smoothstep(w * 2.4, w * 4.0, ndv);
          col = mix(col, vec3(0.08, 0.03, 0.06), ink);
          a = max(a, ink * 0.96);
          gl_FragColor = vec4(col, clamp(a, 0.0, 1.0));
        }`);
  };
  m.customProgramCacheKey = () => "flCapGlass2";
  return m;
};
/** a soft-edged streak texture for the wet highlights (alpha across the width) */
const streakTex = () => ctex("fl_capstreak", 64, 16, (g) => {
  const gr = g.createLinearGradient(0, 0, 0, 16);
  gr.addColorStop(0, "rgba(255,255,255,0)"); gr.addColorStop(0.35, "rgba(255,255,255,0.95)"); gr.addColorStop(0.65, "rgba(255,255,255,0.95)"); gr.addColorStop(1, "rgba(255,255,255,0)");
  g.fillStyle = gr; g.fillRect(0, 0, 64, 16);
});
/** a highlight strip lying ON the tube at angle `ang` (0 = facing the cameras (+z), + = up) over [s0, s1] */
const streakGeo = (ang: number, halfW: number, s0: number, s1: number, R: number) => {
  const P: number[] = [], UV: number[] = [], I: number[] = [], n = 12;
  for (let i = 0; i <= n; i++) {
    const s = s0 + ((s1 - s0) * i) / n, c = capPoint(s);
    for (let k = 0; k < 2; k++) {
      const a = ang + (k ? halfW : -halfW) / R;
      P.push(c[0], c[1] + Math.sin(a) * R, c[2] + Math.cos(a) * R); UV.push(i / n, k);
    }
    if (i < n) { const b = i * 2; I.push(b, b + 2, b + 1, b + 1, b + 2, b + 3); }
  }
  const g = new THREE.BufferGeometry(); g.setAttribute("position", new THREE.Float32BufferAttribute(P, 3)); g.setAttribute("uv", new THREE.Float32BufferAttribute(UV, 2)); g.setIndex(I);
  // round the dash ends a little (taper the width at both ends)
  const p = g.getAttribute("position");
  for (let i = 0; i <= n; i++) {
    const e = Math.min(1, Math.min(i, n - i) / 2.2), c = capPoint(s0 + ((s1 - s0) * i) / n);
    for (let k = 0; k < 2; k++) { const j = i * 2 + k, a = ang + ((k ? halfW : -halfW) * (0.35 + 0.65 * e)) / R; p.setXYZ(j, c[0], c[1] + Math.sin(a) * R, c[2] + Math.cos(a) * R); }
  }
  return g;
};
export const CAP_OUT = CAP_R + 0.02;
export const buildCapillary = (root: THREE.Group) => {
  const L2 = CAP_LEN / 2, a = capPoint(-L2 - 0.05), b = capPoint(L2 + 0.05);
  const line = new THREE.LineCurve3(V(...a), V(...b));
  // the glass wall (outer surface; DoubleSide: the far wall's inside glows behind the cells)
  const glass = new THREE.Mesh(new THREE.TubeGeometry(line, 160, CAP_OUT, 48, false), capGlassMat());
  glass.layers.set(NOINK); glass.renderOrder = 4; glass.frustumCulled = false; root.add(glass);
  // the wet highlights: two long streaks high on the near side, broken into dashes; a faint warm bounce low down
  const hm = new THREE.MeshBasicMaterial({ map: streakTex(), color: new THREE.Color(1.25, 1.22, 1.2), transparent: true, depthWrite: false, toneMapped: false, side: THREE.DoubleSide });
  const lm = new THREE.MeshBasicMaterial({ map: streakTex(), color: new THREE.Color(1.0, 0.72, 0.62), transparent: true, opacity: 0.45, depthWrite: false, toneMapped: false, side: THREE.DoubleSide });
  const sm = new THREE.MeshBasicMaterial({ map: streakTex(), color: new THREE.Color(1.0, 0.95, 0.95), transparent: true, opacity: 0.16, depthWrite: false, toneMapped: false, side: THREE.DoubleSide });
  const R = CAP_OUT + 0.002;
  const dashes: [number, number, number, number, THREE.Material][] = [
    [0.98, 0.009, -1.55, -0.62, hm], [0.98, 0.009, -0.55, -0.47, hm], [0.98, 0.009, -0.4, 0.04, hm], [0.98, 0.009, 0.085, 0.125, hm], [0.98, 0.009, 0.17, 0.92, hm], [0.98, 0.009, 1.0, 1.55, hm],
    [1.2, 0.004, -1.5, -0.2, hm], [1.2, 0.004, -0.12, 0.6, hm], [1.2, 0.004, 0.68, 1.5, hm],
    [-1.05, 0.006, -1.5, 1.5, lm], [0.72, 0.03, -1.55, 1.55, sm],
  ];
  for (const [ang, w, s0, s1, mat] of dashes) { const m = new THREE.Mesh(streakGeo(ang, w, s0, s1, R), mat); m.layers.set(NOINK); m.renderOrder = 5; m.frustumCulled = false; root.add(m); }
  // the feeding arteriole (right, +x: up into the upper arcade) + the draining venule (left, -x: down-left), opaque + inked
  const Bv = new Batch(0.34);
  const end = (sg: number, chart: [number, number][], r0: number, r1: number, hex: string) => {
    const pts: THREE.Vector3[] = [], rad: number[] = [];
    // lifted section: on the tube axis, swelling, then easing down onto the wall
    const s0 = sg * (L2 - 0.12), s1 = sg * (L2 + 0.14);
    const p0 = V(...capPoint(s0)), p1 = V(...capPoint(s1));
    const wall = chart.map(([x, y]) => onWall(x, y, EYE_R - 0.02));
    const c = new THREE.CatmullRomCurve3([p0, p1, ...wall], false, "centripetal"), Ln = c.getLength(), n = Math.ceil(Ln / 0.05);
    for (let i = 0; i <= n; i++) {
      const u = i / n, p = c.getPointAt(u), d = SHELL_C.distanceTo(p);
      // keep its centre at most 0.4 r inside the wall (half sunk) once it is down
      const r = u < 0.06 ? CAP_OUT + 0.004 + (r0 - CAP_OUT) * (u / 0.06) : r0 + (r1 - r0) * Math.pow((u - 0.06) / 0.94, 0.8);
      if (d > EYE_R - 0.4 * r) p.sub(SHELL_C).setLength(EYE_R - 0.4 * r).add(SHELL_C);
      pts.push(p); rad.push(r);
    }
    Bv.add(vesselGeo(pts, rad, true, 20), hex, "gloss", THREE.DoubleSide);
  };
  // the cells flow +x: in from the arteriole on the left, out into the venule on the right
  end(-1, [[-L2 - 0.55, 0.8], [-2.55, 0.45], [-3.2, -0.25], [-3.62, -1.05], [-3.8, -1.5]], 0.19, 0.06, "#dc2f3c");   // joins the lower arcade
  end(1, [[L2 + 0.55, 1.08], [2.32, 1.3], [2.5, 1.68], [2.4, 2.02]], 0.21, 0.07, "#7e1a3c");   // joins the upper arcade
  Bv.build(root, false);
};
