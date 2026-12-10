// OWNER: agent a (sets). THE EAR CANAL cutaway (local to EAR; shot 4 "ear"), lit by its OWN rig (sets_kit imat): a big cosy CROSS-SECTION
// of the head (cartoon, never gore) facing the camera in the z = 0 plane, the canal cut lengthwise along the diagonal from the opening (open,
// bottom-left) up to the eardrum (drum, top-right).
//   Canal coords: P = open + s * A + w * N (A = the canal axis, N = its left normal); s = 0 at the opening, s = SDRUM at the eardrum.
//   THE CUT FACE: soft bands parallel to the SKIN LINE (s = skinS(w): a little lip each side of the mouth): SKIN (BEAN's skin tone) ->
//     cream FAT -> rose FLESH -> an ivory BONE zone round the inner canal (s >= boneS(w)); raised soft piping on every layer boundary (the
//     ink reads the layers); painted mottles + round cells; a dark-rose backing behind (no pinholes).
//   THE CANAL: a glossy pink half-pipe (radius canalR) behind the cut from the mouth to the drum, soft fold rings, a few cartoon HAIRS deeper
//     in (clear of the thumb's reach), a little wax-yellow rim at the mouth (cute, not gross).
//   THE EARDRUM's RING FRAME (bony ivory) at drum, facing the camera (+z); the membrane is body's (EARDRUM_R) at z 0.
//   OUTSIDE (s < skinS): a warm evening sky with the low SUN right behind the thumb's root (the visible source: its halo leaks round the
//     thumb: lightfx EarFx), soft clouds; the head's outer skin wraps back from the skin line.
//   Canal interior + the eardrum kept clear (the wave + the drum wobble read). Watermark corner = calm flesh.
import * as THREE from "three";
import { EAR } from "./story";
import { EARD } from "./sets_layout";
import { Bat, TRS, V3, C3, lset, imat, setAperture, setLights, LDef } from "./sets_kit";
import { halfPipe } from "./sets_cut";
import { NOINK } from "../bridge/ink";
import * as MT from "./sets_mrtex";

const TAU = Math.PI * 2;
const { open: O, drum: D, canalR: R, drumR: DR } = EARD;
/** the canal axis + its left normal (unit, in xy) */
export const CA = (() => { const x = D[0] - O[0], y = D[1] - O[1], l = Math.hypot(x, y); return { ax: x / l, ay: y / l, nx: -y / l, ny: x / l, len: l }; })();
const SDRUM = CA.len, WM = 2.6, SMAX = 4.6;
/** the skin line (s of the head's outer surface at w): a soft lip either side of the mouth */
export const skinS = (w: number) => -0.1 + 0.07 * w * w - 0.05 * Math.exp(-(((Math.abs(w) - 0.5) / 0.18) ** 2));
const boneS = (w: number) => 1.5 + 0.6 * w * w;
/** canal coords -> local xy */
export const sw = (s: number, w: number): [number, number] => [O[0] + s * CA.ax + w * CA.nx, O[1] + s * CA.ay + w * CA.ny];

type Rig = { au: C3; ad: C3; leak: C3; leak2: C3; fill: C3 };
const RIG: Rig = { au: [0.42, 0.42, 0.66], ad: [0.46, 0.32, 0.32], leak: [2.4, 1.5, 0.75], leak2: [1.0, 0.62, 0.32], fill: [0.2, 0.18, 0.26] };

/** a band of the cut face between s = sA(w) and sB(w) over w in [wa, wb] (grid), at depth z; uv = local xy (metres) */
const bandGeo = (sA: (w: number) => number, sB: (w: number) => number, wa: number, wb: number, z: number, nw = 40, nu = 8) => {
  const pos: number[] = [], uv: number[] = [], idx: number[] = [];
  for (let i = 0; i <= nw; i++) {
    const w = wa + ((wb - wa) * i) / nw, a = sA(w), b = sB(w);
    for (let j = 0; j <= nu; j++) { const s = a + ((b - a) * j) / nu, [x, y] = sw(s, w); pos.push(x, y, z); uv.push(x, y); }
  }
  for (let i = 0; i < nw; i++) for (let j = 0; j < nu; j++) { const a = i * (nu + 1) + j, b = a + nu + 1; idx.push(a, b, a + 1, a + 1, b, b + 1); }
  const g = new THREE.BufferGeometry(); g.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute("uv", new THREE.Float32BufferAttribute(uv, 2));
  g.setIndex(idx); g.computeVertexNormals();
  return g;
};

export class EarShell {
  root = new THREE.Group();
  private S = lset();
  constructor() {
    const g = new THREE.Group(); g.position.set(...EAR); this.root.add(g);
    const S = this.S, b = new Bat(), c = new Bat();
    const skinM = imat(S, { map: MT.fleshTex("skin", "#ffcfa6", "255,230,206", "220,150,120"), rep: [1, 1], rim: 0.06 });
    const fatM = imat(S, { map: MT.fleshTex("fat", "#ffe6b0", "255,246,214", "226,190,120"), rep: [1, 1], rim: 0.04 });
    const fleshM = imat(S, { map: MT.fleshTex("flesh", "#f2a09a", "255,196,190", "200,100,110"), rep: [1, 1], rim: 0.04 });
    const boneM = imat(S, { map: MT.fleshTex("bone", "#f6e8d2", "255,252,240", "214,190,170"), rep: [1, 1], spec: 30, specK: 0.25, rim: 0.06 });
    const backM = imat(S, { col: "#a85a68" });
    const canalM = imat(S, { map: MT.canalWallTex(), rep: [1, 1 / 0.5], spec: 46, specK: 0.7, rim: 0.12 });
    const pipeM = imat(S, { spec: 30, specK: 0.4, rim: 0.1 });
    const hairM = imat(S, { spec: 20, specK: 0.3 });
    // ================================================== THE CUT FACE: bands (split round the canal slot |w| < R, s < SDRUM)
    {
      const L: [(w: number) => number, (w: number) => number, THREE.Material, number][] = [
        [skinS, (w) => skinS(w) + 0.075, skinM, 0.004],
        [(w) => skinS(w) + 0.075, (w) => skinS(w) + 0.32, fatM, 0.002],
        [(w) => skinS(w) + 0.32, boneS, fleshM, 0],
        [boneS, () => SMAX, boneM, 0.003],
      ];
      for (const [sA, sB, m, z] of L) {
        b.add(bandGeo(sA, sB, -WM, -R, z), m);
        b.add(bandGeo(sA, sB, R, WM, z), m);
        // the middle (over the slot): only beyond the eardrum. (QA-B fix 5) it starts PAST the membrane's far edge, under the ring frame:
        // starting at the drum's centre it cut through the tilted membrane (a straight line at rest, a pale torn "lens" after the boom)
        // (its start follows the ring frame's circle, so the seam always hides under the ring tube)
        const SM = (w: number) => SDRUM + Math.sqrt(Math.max(0, (DR + 0.045) ** 2 - w * w)), a2 = (w: number) => Math.max(sA(w), SM(w)), b2 = (w: number) => Math.max(sB(w), SM(w));
        if (sB(0) > SM(0)) b.add(bandGeo(a2, b2, -R, R, z, 48, 8), m);
      }
      // the backing (behind the canal pipe; closes any pinhole) + the outer skin wrapping back from the skin line
      b.add(bandGeo((w) => skinS(w) + 0.02, () => SMAX, -WM, WM, -R - 0.03, 40, 4), backM);
      {
        const pos: number[] = [], idx: number[] = [], n = 60;
        for (let i = 0; i <= n; i++) { const w = -WM + (2 * WM * i) / n, [x, y] = sw(skinS(w), w); pos.push(x, y, 0.004, x, y, -1.4); }
        for (let i = 0; i < n; i++) { const a = i * 2; idx.push(a, a + 2, a + 1, a + 1, a + 2, a + 3); }
        const sg = new THREE.BufferGeometry(); sg.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3)); sg.setIndex(idx); sg.computeVertexNormals();
        b.add(sg, skinM);
      }
      // raised soft PIPING on the layer boundaries (outside the slot) + round the slot's two edges
      const pipe = (sF: (w: number) => number, wa: number, wb: number, r: number, col: string) => {
        const pts: THREE.Vector3[] = [];
        for (let i = 0; i <= 40; i++) { const w = wa + ((wb - wa) * i) / 40, [x, y] = sw(sF(w), w); pts.push(V3(x, y, 0.004)); }
        c.tube(pipeM, pts, r, 60, col, 6);
      };
      for (const [wa, wb] of [[-WM, -R], [R, WM]]) {
        pipe((w) => skinS(w) + 0.075, wa, wb, 0.012, "#f4b890");
        pipe((w) => skinS(w) + 0.32, wa, wb, 0.012, "#e8a0a0");
        pipe(boneS, wa, wb, 0.014, "#e8d4c0");
      }
      pipe(boneS, -R, R, 0.014, "#e8d4c0");
      for (const s of [-1, 1]) {
        const pts: THREE.Vector3[] = [];
        for (let i = 0; i <= 30; i++) { const ss = skinS(s * R) + ((SDRUM + Math.sqrt(Math.max(0, (DR + 0.045) ** 2 - R * R)) - skinS(s * R)) * i) / 30, [x, y] = sw(ss, s * R); pts.push(V3(x, y, 0.006)); }
        c.tube(pipeM, pts, 0.018, 60, "#f0a0a0", 6);
      }
    }
    // ================================================== THE CANAL: the half-pipe, fold rings, hairs, the wax rim
    {
      const pts: THREE.Vector3[] = [];
      for (let i = 0; i <= 8; i++) { const s = -0.12 + ((SDRUM + DR + 0.08 + 0.12) * i) / 8, [x, y] = sw(s, 0); pts.push(V3(x, y, 0)); }
      const { g: hp, curve } = halfPipe(pts, R, 80, 20, 0.5);
      b.add(hp, canalM);
      // soft fold rings (half tori round the back of the tube)
      const Lc = curve.getLength(), Z = V3(0, 0, 1);
      // (QA-B fix 5) the half-pipe runs on PAST the membrane, under the cut face's middle band (no gap where the band now starts later)
      for (let d = 0.55; d < Lc - 0.94; d += 0.32) {
        const u = d / Lc, p = curve.getPointAt(u), t = curve.getTangentAt(u), n = V3(0, 0, 0).crossVectors(t, Z).normalize(), bb = V3(0, 0, 0).crossVectors(n, t).normalize();
        const m = new THREE.Matrix4().makeBasis(n, bb.clone().negate(), t).setPosition(p);
        c.add(new THREE.TorusGeometry(R - 0.012, 0.016, 6, 24, Math.PI), pipeM, m, "#f6a8aa");
      }
      // the wax-yellow rim at the mouth (cute)
      {
        const u = 0.1 / Lc, p = curve.getPointAt(u), t = curve.getTangentAt(u), n = V3(0, 0, 0).crossVectors(t, Z).normalize(), bb = V3(0, 0, 0).crossVectors(n, t).normalize();
        const m = new THREE.Matrix4().makeBasis(n, bb.clone().negate(), t).setPosition(p);
        c.add(new THREE.TorusGeometry(R - 0.02, 0.028, 8, 24, Math.PI), pipeM, m, "#ffd870");
      }
      // a few cartoon HAIRS (deeper than the thumb tip reaches, curling toward the canal centre, never across the axis)
      const hairs: [number, number, number][] = [[0.62, -1, 0.5], [0.74, 1, 0.2], [0.9, -1, 0.8], [1.02, 1, 0.6], [1.2, -1, 0.3]];
      for (const [s, side, ph] of hairs) {
        const a = Math.PI * (0.18 + 0.12 * ph) * side; // angle round the back of the pipe from -z
        const [cx, cy] = sw(s, 0), root = V3(cx + CA.nx * Math.sin(a) * R * 0.96, cy + CA.ny * Math.sin(a) * R * 0.96, -Math.cos(a) * R * 0.96);
        const tipIn = V3(cx + CA.nx * Math.sin(a) * R * 0.55 + CA.ax * 0.06, cy + CA.ny * Math.sin(a) * R * 0.55 + CA.ay * 0.06, -Math.cos(a) * R * 0.6);
        const mid = root.clone().lerp(tipIn, 0.5).add(V3(CA.ax * 0.03, CA.ay * 0.03, 0.02));
        c.tube(hairM, [root, mid, tipIn], 0.008, 12, "#6a3a2a", 5);
      }
    }
    // ================================================== THE EARDRUM's RING FRAME (bony ivory, facing the camera)
    {
      c.torus(imat(S, { spec: 36, specK: 0.5, rim: 0.12 }), DR + 0.035, 0.045, TRS(D[0], D[1], 0.015), "#f6ead4", TAU, 12);
      for (let k = 0; k < 8; k++) { const a = (k / 8) * TAU + 0.2; c.sph(pipeM, TRS(D[0] + Math.cos(a) * (DR + 0.035), D[1] + Math.sin(a) * (DR + 0.035), 0.055, 0, 0, 0, 0.022), 8, "#e8d4b8"); }
    }
    b.build(g, false); c.build(g, true);
    // ================================================== OUTSIDE: the warm sky + the low sun behind the thumb's root
    {
      const [sx, sy] = sw(-0.42, 0.02);
      const sky = new THREE.Mesh(new THREE.PlaneGeometry(3.4, 3.4), new THREE.MeshBasicMaterial({ map: MT.earSkyTex(), fog: false }));
      // the texture's sun sits at uv (0.645, 0.414): place the plane so it lands at (sx, sy) on the cut plane, seen from the camera
      const z = -1.6, k = (3.4 + 1.6) / 3.4, px = sx * k, py = 1.5 + (sy - 1.5) * k;
      sky.position.set(px - (0.645 - 0.5) * 3.4, py - (0.414 - 0.5) * 3.4, z); sky.layers.set(NOINK); g.add(sky);
    }
    this.root.traverse((o) => { o.frustumCulled = false; });
  }
  update(_id: number, t: number, _f: number) {
    const S = this.S, rg = RIG;
    const W = (x: number, y: number, z: number) => V3(EAR[0] + x, EAR[1] + y, EAR[2] + z);
    S.u.uOpen.value = 0; S.u.uTT.value = t; S.u.uFogCap.value = 0.0; S.u.uSpSh.value = 0; S.u.uDK.value = 0; S.u.uMapK.value = 0;
    (S.u.uO.value as THREE.Vector3).set(...EAR);
    (S.u.uBA0.value as THREE.Vector3).set(-9, -9, -9); (S.u.uBA1.value as THREE.Vector3).set(9, 9, 9);
    (S.u.uBB0.value as THREE.Vector3).set(0, 0, 0); (S.u.uBB1.value as THREE.Vector3).set(0, 0, 0);
    (S.u.uBand.value as THREE.Vector4).set(0, 1, 0, 0);
    S.u.uAO.value = 0; (S.u.uSpC.value as THREE.Vector3).set(0, 0, 0);
    (S.u.uLf.value as THREE.Vector3[]).forEach((L) => L.set(0, 0, 0));
    (S.u.uSC.value as THREE.Vector3).set(0, 0, 0);
    setAperture(S, 0, null); setAperture(S, 1, null);
    const [mx, my] = sw(0.05, 0), [ix, iy] = sw(0.7, 0), [dx, dy] = sw(SDRUM * 0.5, 0);
    const L: LDef[] = [
      { p: W(mx, my, 0.25), c: rg.leak, r: 0.75 },                       // the sun leaking round the thumb at the mouth
      { p: W(ix, iy, 0.15), c: rg.leak2, r: 0.7 },                       // ... its warm spill a little way in
      { p: W(dx + 0.6, dy + 0.4, 1.6), c: rg.fill, r: 3.0 },             // a cool soft fill from the camera side (the deep canal stays blue)
      { p: W(D[0], D[1], 0.4), c: [0.32, 0.26, 0.3], r: 0.6 },           // a soft rose glow on the eardrum (it reads)
    ];
    setLights(S, L, rg.au, rg.ad);
  }
}
