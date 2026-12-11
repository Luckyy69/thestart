// OWNER: agent a (sets). The CUT-AWAY HEAD kit shared by THE THROAT (sets_throat) + THE BABY THROAT (sets_baby). Technique: hum's FINAL
// sets_head.ts (a profile-outline SHELL: the silhouette sampled as a smooth curve, offset inward, extruded in z as an outer skin, an inner
// skin + an inked cut-face band (skin outside, plaster inside), one PAINTED BACK-WALL canvas, the far side's outer plate) + half-pipe
// tunnels (the back half of a tube: the cut-away channel the air / food walk down), floor slabs with holes, the warm hazy cloud sky.
import * as THREE from "three";
import { Bat, TRS } from "./sets_kit";
import { hm } from "./sets_mat";
import { ctex, rng, cloudHD } from "../bridge/paint";
import { NOINK } from "../bridge/ink";

export const TAU = Math.PI * 2, INK = "#241726";
export type P2 = [number, number];
export const smoothPts = (c: P2[], n: number): P2[] => new THREE.CatmullRomCurve3(c.map(([x, y]) => new THREE.Vector3(x, y, 0)), false, "centripetal").getSpacedPoints(n).map((v) => [v.x, v.y]);
/** inward offset: s = +1 for a counter-clockwise run (interior on the left), -1 for clockwise */
export const offset = (P: P2[], d: number, s: number): P2[] => P.map((p, i) => {
  const a = P[Math.max(0, i - 1)], b = P[Math.min(P.length - 1, i + 1)], tx = b[0] - a[0], ty = b[1] - a[1], l = Math.hypot(tx, ty) || 1;
  return [p[0] + (-ty / l) * d * s, p[1] + (tx / l) * d * s];
});
/** the inner wall's x span at height y (min, max of the polygon's crossings) */
export const spanAt = (poly: P2[], y: number): [number, number] => {
  let lo = 1e9, hi = -1e9;
  for (let i = 0; i < poly.length; i++) {
    const a = poly[i], b = poly[(i + 1) % poly.length];
    if ((a[1] - y) * (b[1] - y) > 0 || a[1] === b[1]) continue;
    const x = a[0] + ((y - a[1]) / (b[1] - a[1])) * (b[0] - a[0]); lo = Math.min(lo, x); hi = Math.max(hi, x);
  }
  return [lo, hi];
};
/** a skin ribbon along a run A extruded z0..z1 (uv: u = arc length, v = -z); skip(segment midpoint, z mid) drops quads */
export const strip = (A: P2[], z0: number, z1: number, flip: boolean, skip?: (p: P2, z: number) => boolean, nz = 1) => {
  const pos: number[] = [], uv: number[] = [];
  let u = 0;
  for (let i = 0; i < A.length - 1; i++) {
    const a = A[i], b = A[i + 1], l = Math.hypot(b[0] - a[0], b[1] - a[1]);
    for (let k = 0; k < nz; k++) {
      const za = z0 + ((z1 - z0) * k) / nz, zb = z0 + ((z1 - z0) * (k + 1)) / nz;
      if (skip && skip([(a[0] + b[0]) / 2, (a[1] + b[1]) / 2], (za + zb) / 2)) continue;
      const q = [[a[0], a[1], za, u, za], [b[0], b[1], za, u + l, za], [b[0], b[1], zb, u + l, zb], [a[0], a[1], zb, u, zb]];
      for (const j of flip ? [0, 2, 1, 0, 3, 2] : [0, 1, 2, 0, 2, 3]) { pos.push(q[j][0], q[j][1], q[j][2]); uv.push(q[j][3], -q[j][4]); }
    }
    u += l;
  }
  const g = new THREE.BufferGeometry(); g.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute("uv", new THREE.Float32BufferAttribute(uv, 2)); g.computeVertexNormals();
  return g;
};
/** a flat band at z between two runs A (outer) + B (inner, same count) */
export const band = (A: P2[], B: P2[], z: number, flip: boolean, skip?: (p: P2) => boolean) => {
  const pos: number[] = [];
  for (let i = 0; i < A.length - 1; i++) {
    if (skip && skip([(A[i][0] + A[i + 1][0]) / 2, (A[i][1] + A[i + 1][1]) / 2])) continue;
    const q = [A[i], A[i + 1], B[i + 1], B[i]];
    for (const j of flip ? [0, 2, 1, 0, 3, 2] : [0, 1, 2, 0, 2, 3]) pos.push(q[j][0], q[j][1], z);
  }
  const g = new THREE.BufferGeometry(); g.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3)); g.computeVertexNormals();
  g.setAttribute("uv", new THREE.Float32BufferAttribute(new Array((pos.length / 3) * 2).fill(0), 2));
  return g;
};
/** split a run into maximal sub-runs by a predicate on the points */
export const runs = (P: P2[], f: (p: P2) => boolean): { pts: P2[]; on: boolean; i0: number }[] => {
  const out: { pts: P2[]; on: boolean; i0: number }[] = [];
  let cur: P2[] = [P[0]], on = f(P[0]), i0 = 0;
  for (let i = 1; i < P.length; i++) { const o = f(P[i]); cur.push(P[i]); if (o !== on) { out.push({ pts: cur, on, i0 }); cur = [P[i]]; on = o; i0 = i; } }
  if (cur.length > 1) out.push({ pts: cur, on, i0 });
  return out;
};
export const shapeOf = (poly: P2[], holes: P2[][] = []) => { const s = new THREE.Shape(poly.map(([x, y]) => new THREE.Vector2(x, y))); for (const h of holes) s.holes.push(new THREE.Path(h.map(([x, y]) => new THREE.Vector2(x, y)))); return s; };
export const circle = (cx: number, cy: number, r: number, n = 40): P2[] => Array.from({ length: n }, (_, i) => [cx + r * Math.cos((i / n) * TAU), cy + r * Math.sin((i / n) * TAU)] as P2);
/** a horizontal slab (top at y, thickness t) over x0..x1, z0..z1 (z0 > z1), with polygon holes given in (x, z) */
export const slab = (x0: number, x1: number, y: number, t: number, z0: number, z1: number, holes: P2[][] = []) => {
  const s = shapeOf([[x0, -z0], [x1, -z0], [x1, -z1], [x0, -z1]], holes.map((h) => h.map(([x, z]) => [x, -z] as P2)));
  const g = new THREE.ExtrudeGeometry(s, { depth: t, bevelEnabled: false, curveSegments: 24 });
  g.rotateX(-Math.PI / 2); g.translate(0, y - t, 0);
  const p = g.getAttribute("position") as THREE.BufferAttribute, uv = g.getAttribute("uv") as THREE.BufferAttribute;
  for (let i = 0; i < p.count; i++) uv.setXY(i, p.getX(i), p.getZ(i));
  return g;
};
/** a HALF-PIPE along a 3D polyline (the back half of a tube of radius r: open toward +z = the cameras), uv u = around, v = along (m) */
export const halfPipe = (pts: THREE.Vector3[], r: number, seg = 60, rs = 14, frac = 0.5) => {
  const curve = new THREE.CatmullRomCurve3(pts, false, "centripetal"), P = curve.getSpacedPoints(seg), L = curve.getLength();
  const pos: number[] = [], uv: number[] = [], idx: number[] = [], Z = new THREE.Vector3(0, 0, 1);
  for (let i = 0; i <= seg; i++) {
    const t = curve.getTangentAt(i / seg), n = new THREE.Vector3().crossVectors(t, Z).normalize(), b = new THREE.Vector3().crossVectors(n, t).normalize();
    // b ~ +z (toward the lens); the half ring runs from +n through -b to -n (the back half)
    for (let k = 0; k <= rs; k++) {
      const a = -Math.PI * frac + (k / rs) * Math.PI * 2 * frac, c = Math.cos(a), s = Math.sin(a);
      const p = P[i].clone().addScaledVector(n, r * s).addScaledVector(b, -r * c);
      pos.push(p.x, p.y, p.z); uv.push(k / rs, (i / seg) * L);
    }
  }
  for (let i = 0; i < seg; i++) for (let k = 0; k < rs; k++) { const a = i * (rs + 1) + k, b2 = a + rs + 1; idx.push(a, b2, a + 1, a + 1, b2, b2 + 1); }
  const g = new THREE.BufferGeometry(); g.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute("uv", new THREE.Float32BufferAttribute(uv, 2)); g.setIndex(idx); g.computeVertexNormals();
  return { g, curve };
};
/** rib rings round a half-pipe (half tori every `step` m) */
export const pipeRibs = (B: Bat, mat: THREE.Material, curve: THREE.Curve<THREE.Vector3>, r: number, step: number, col: string, from = 0.04, to = 0.98) => {
  const L = curve.getLength(), Z = new THREE.Vector3(0, 0, 1);
  for (let d = from * L; d < to * L; d += step) {
    const u = d / L, p = curve.getPointAt(u), t = curve.getTangentAt(u), n = new THREE.Vector3().crossVectors(t, Z).normalize(), b = new THREE.Vector3().crossVectors(n, t).normalize();
    const m = new THREE.Matrix4().makeBasis(n, b.clone().negate(), t).setPosition(p);
    B.add(new THREE.TorusGeometry(r, 0.022, 6, 20, Math.PI), mat, m, col);
  }
};
export type ShellSpec = {
  key: string; CU: P2[]; CL: P2[]; nU: number; nL: number; band: number; zb: number; zo: number;
  isNose: (p: P2) => boolean; skip: (p: P2, z: number) => boolean; skipB: (p: P2) => boolean;
  skin: string; noseCol: string; plaster: string; noseCut: string; backTex: THREE.Texture; bw: { x0: number; x1: number; y0: number; y1: number }; holes: P2[][];
};
/** THE SHELL: outer skin, inner skin, the cut-face band (skin + plaster), the painted back wall (with holes), the far side's plate */
export const buildShell = (R: THREE.Object3D, S: ShellSpec) => {
  const OU = smoothPts(S.CU, S.nU), OL = smoothPts(S.CL, S.nL), IU = offset(OU, S.band, 1), IL = offset(OL, S.band, -1);
  const OUTER: P2[] = [...OU, ...[...OL].reverse()], INNER: P2[] = [...IU, ...[...IL].reverse()];
  const skin = hm(S.key + "Skin", { color: S.skin }), noseM = hm(S.key + "Nose", { color: S.noseCol }), plaster = hm(S.key + "Plaster", { color: S.plaster }), cutPink = hm(S.key + "CutPink", { color: S.noseCut });
  const addM = (g: THREE.BufferGeometry, m: THREE.Material) => { const ms = new THREE.Mesh(g, m); ms.castShadow = true; ms.receiveShadow = true; R.add(ms); return ms; };
  for (const [O, I, ccw] of [[OU, IU, true], [OL, IL, false]] as [P2[], P2[], boolean][]) {
    const MID = offset(O, S.band * 0.62, ccw ? 1 : -1);
    for (const rn of runs(O, S.isNose)) {
      const n = rn.pts.length, Ii = I.slice(rn.i0, rn.i0 + n), Mi = MID.slice(rn.i0, rn.i0 + n);
      addM(strip(rn.pts, 0, -S.zo, !ccw, S.skip, 4), rn.on ? noseM : skin);
      addM(strip(Ii, 0, -S.zb, ccw, S.skip, 4), rn.on ? cutPink : plaster);
      addM(band(rn.pts, Mi, 0, !ccw, S.skipB), rn.on ? noseM : skin);
      addM(band(Mi, Ii, 0.0005, !ccw, S.skipB), rn.on ? cutPink : plaster);
    }
  }
  const bg = new THREE.ShapeGeometry(shapeOf(INNER, S.holes), 1); bg.translate(0, 0, -S.zb);
  const bp = bg.getAttribute("position") as THREE.BufferAttribute, buv = bg.getAttribute("uv") as THREE.BufferAttribute, W = S.bw;
  for (let i = 0; i < bp.count; i++) buv.setXY(i, (bp.getX(i) - W.x0) / (W.x1 - W.x0), (bp.getY(i) - W.y0) / (W.y1 - W.y0));
  S.backTex.wrapS = S.backTex.wrapT = THREE.ClampToEdgeWrapping;
  addM(bg, hm(S.key + "BackM", { map: S.backTex }));
  const og = new THREE.ShapeGeometry(shapeOf(OUTER, S.holes), 1); og.rotateY(Math.PI); og.scale(-1, 1, 1); og.translate(0, 0, -S.zo);
  addM(og, skin);
  return { OU, OL, IU, IL, OUTER, INNER, skin, plaster };
};
/** hair strokes (u along the outline, v across the depth) */
export const hairTex = (key: string, base: string) => ctex(key, 512, 256, (g, r) => {
  g.fillStyle = base; g.fillRect(0, 0, 512, 256);
  for (let i = 0; i < 260; i++) { const x = r() * 512, y = r() * 256; g.strokeStyle = r() < 0.5 ? "rgba(40,18,10,0.45)" : "rgba(170,110,60,0.35)"; g.lineWidth = 2 + r() * 3; g.beginPath(); g.moveTo(x, y); g.quadraticCurveTo(x + 14, y + 20, x + 4, y + 46); g.stroke(); }
});
/** the tee / onesie stripes (horizontal: v = y metres / period) */
export const stripeTex = (key: string, a: string, b: string) => ctex(key, 64, 256, (g) => { g.fillStyle = b; g.fillRect(0, 0, 64, 256); g.fillStyle = a; g.fillRect(0, 0, 64, 128); });
/** the warm hazy sky round a cut-away: soft golden clouds (never high top-left) + THE CLOUD SEA below the horizon (no empty void) */
export const cloudSky = (R: THREE.Object3D, seed: number, pal: { lit: string; mid: string; shade: string }, sea: { lit: string; mid: string; shade: string }) => {
  const q = rng(seed);
  const SPOTS: [number, number, number][] = [[250, 2.5, 300], [262, 4.5, 240], [276, 2.0, 360], [289, 7.5, 260], [301, 3.2, 320], [238, 3.5, 280], [314, 9, 220], [228, 2.0, 380]];
  SPOTS.forEach(([b, e, w], i) => {
    const d = 2200 + 300 * q(), br = (b * Math.PI) / 180, el = (e * Math.PI) / 180;
    const m = new THREE.Mesh(new THREE.PlaneGeometry(1, 0.5), new THREE.MeshBasicMaterial({ map: cloudHD(seed % 50 + i, pal), transparent: true, depthWrite: false, fog: false }));
    m.position.set(Math.cos(br) * d * Math.cos(el), d * Math.sin(el), Math.sin(br) * d * Math.cos(el)); m.rotation.y = Math.atan2(-m.position.x, -m.position.z); m.scale.set(q() < 0.5 ? -w : w, w, 1);
    m.layers.set(NOINK); m.frustumCulled = false; m.renderOrder = 1; R.add(m);
  });
  const rows: [number, number, number][] = [[-1.6, 260, 15], [-4.5, 420, 13], [-9, 620, 11], [-15, 900, 9], [-23, 1300, 8], [-33, 1700, 7]];
  rows.forEach(([e, w, n], ri) => {
    for (let k = 0; k < n; k++) {
      const b = 200 + (140 * (k + 0.5 * (ri % 2) + 0.3 * q())) / n, d = 2000 - ri * 40, br = (b * Math.PI) / 180, el = ((e + 1.6 * (q() - 0.5)) * Math.PI) / 180;
      const m = new THREE.Mesh(new THREE.PlaneGeometry(1, 0.5), new THREE.MeshBasicMaterial({ map: cloudHD(70 + ((ri * 7 + k) % 12), sea), transparent: true, depthWrite: false, fog: false }));
      m.position.set(Math.cos(br) * d * Math.cos(el), d * Math.sin(el), Math.sin(br) * d * Math.cos(el)); m.rotation.y = Math.atan2(-m.position.x, -m.position.z);
      m.scale.set(q() < 0.5 ? -w : w, w * (0.55 + 0.25 * q()), 1);
      m.layers.set(NOINK); m.frustumCulled = false; m.renderOrder = 1 + ri * 0.01; R.add(m);
    }
  });
};
/** a sign board texture: a bold word (spelled exactly) + a small DRAWN icon under it */
export const signTex = (key: string, word: string, bg: string, fg: string, icon: (g: CanvasRenderingContext2D) => void, glow = false) => ctex(key + (glow ? "G" : ""), 512, 384, (g) => {
  g.fillStyle = glow ? "#000000" : bg; g.fillRect(0, 0, 512, 384);
  if (!glow) { g.strokeStyle = INK; g.lineWidth = 16; g.strokeRect(8, 8, 496, 368); g.strokeStyle = "rgba(255,255,255,0.6)"; g.lineWidth = 6; g.strokeRect(26, 26, 460, 332); }
  g.font = `900 ${word.length > 3 ? 168 : 196}px 'DejaVu Sans', 'Liberation Sans', sans-serif`; g.textAlign = "center"; g.textBaseline = "alphabetic";
  if (!glow) { g.lineWidth = 18; g.strokeStyle = INK; g.lineJoin = "round"; g.strokeText(word, 256, 230); }
  g.fillStyle = glow ? "#ffffff" : fg; g.fillText(word, 256, 230);
  if (!glow) icon(g);
});
