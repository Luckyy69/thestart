// OWNER: agent b (interior / props). THE CONTROL ROOM's cosy operator dressing (local to HEAD; shot 2). Generic, no words:
//   a mug of cocoa (+ a marshmallow) and a plate of round biscuits on the console's LEFT bank, a stack of blank index cards, blank sticky
//   notes on the monitor's frame, a wall clock WITHOUT numbers (above the monitor, between the eye windows), a cable reel + two cable runs
//   on the floor behind the console, a brass hook with a spare mini headset on the console's right end. Nothing on the console top between
//   the lens and THE BUZZ! BUTTON or the worker's face (the button bay + the right bank's knobs are body's).
import * as THREE from "three";
import { BZ_PAL, MON_C, MON_W, MON_H, HD_BACK_Z, CONSOLE_W, CONSOLE_L, CONSOLE_D } from "./story";
import { Batch, cylY, sph, sweep } from "./body_mat";
import { rbox } from "./body_kit";
import { mk, texMat } from "./body_bzkit";
import { noteTex, clockTex, biscuitTex } from "./body_bzart";

type P3 = [number, number, number];
const tube = (pts: P3[], r: number) => {
  const prof: [number, number][] = []; for (let k = 0; k < 10; k++) { const q = (k / 10) * Math.PI * 2; prof.push([Math.cos(q) * r, Math.sin(q) * r]); }
  return sweep(new THREE.CatmullRomCurve3(pts.map((p) => new THREE.Vector3(...p))), Math.max(16, pts.length * 10), prof, true);
};
export class CtrlProps {
  root = new THREE.Group();
  constructor() {
    const r = this.root, B = new Batch(0.25), TOP = 0.8, cz = CONSOLE_L[2], z0 = cz - CONSOLE_D / 2;
    // the mug of cocoa (a red band, a handle, a marshmallow)
    const mx = -0.66, mz = cz + 0.08;
    B.add(cylY(0.048, 0.11, mx, TOP + 0.061, mz, 28, 0.052), "#fff4dc", "gloss");
    B.add(cylY(0.05, 0.025, mx, TOP + 0.075, mz, 28, 0.053), "#e0303a", "gloss");
    B.add(cylY(0.045, 0.004, mx, TOP + 0.108, mz, 24), "#6a3a2a", "matte");
    B.add(rbox(0.03, 0.022, 0.03, 0.008).rotateY(0.4).translate(mx + 0.01, TOP + 0.114, mz + 0.005), "#ffffff", "paint");
    B.add(new THREE.TorusGeometry(0.03, 0.009, 8, 20, Math.PI * 1.2).rotateZ(Math.PI * 0.4).translate(mx - 0.045, TOP + 0.065, mz), "#fff4dc", "gloss");
    // the plate of round biscuits
    const px = -0.47, pz = cz + 0.1;
    B.add(cylY(0.1, 0.012, px, TOP + 0.008, pz, 32, 0.085), "#ffffff", "gloss");
    B.build(r);
    const bm = texMat(biscuitTex(), 0.25);
    for (const [dx, dz, y] of [[-0.035, 0.01, 0.022], [0.035, -0.012, 0.022], [0.005, 0.04, 0.022], [0.0, 0.0, 0.038]]) { const b = mk(cylY(0.032, 0.014, 0, 0, 0, 20), bm); b.position.set(px + dx, TOP + y, pz + dz); b.rotation.set(0.15 * dx * 10, 0, 0.1); r.add(b); }
    // a stack of blank index cards (left bank, back corner)
    const Bc = new Batch(0.25);
    for (let i = 0; i < 5; i++) Bc.add(rbox(0.13, 0.006, 0.09, 0.002).rotateY(0.08 * Math.sin(i * 2.1)).translate(-0.74, TOP + 0.006 + i * 0.0065, cz - 0.08), i % 2 ? "#fffaf0" : "#f4ead8", "paint");
    // a brass hook on the console's right end + a spare mini headset (a band + two round red cups)
    const hx = CONSOLE_W / 2 + 0.02, hy = 0.62, hz = cz + 0.05;
    Bc.add(cylY(0.012, 0.06, 0, 0, 0, 10).rotateZ(Math.PI / 2).translate(hx + 0.02, hy, hz), BZ_PAL.brass, "brass");
    Bc.add(sph(0.016, hx + 0.05, hy + 0.01, hz, 1, 1, 1, 10), BZ_PAL.brass, "brass");
    Bc.add(new THREE.TorusGeometry(0.08, 0.012, 8, 24, Math.PI).rotateY(Math.PI / 2).translate(hx + 0.05, hy - 0.07, hz), "#2a2434", "gloss");
    for (const s of [-1, 1]) Bc.add(cylY(0.045, 0.03, 0, 0, 0, 20).rotateX(Math.PI / 2).translate(hx + 0.05, hy - 0.08, hz + s * 0.08), BZ_PAL.headset, "gloss");
    // the cable reel on the floor (right, behind the console) + two cable runs from the console back to the wall
    Bc.add(cylY(0.18, 0.03, 0, 0, 0, 32).rotateX(Math.PI / 2).translate(1.95, 0.18, -1.62), "#c8945a", "paint");
    Bc.add(cylY(0.18, 0.03, 0, 0, 0, 32).rotateX(Math.PI / 2).translate(1.95, 0.18, -1.86), "#c8945a", "paint");
    Bc.add(cylY(0.12, 0.22, 0, 0, 0, 32).rotateX(Math.PI / 2).translate(1.95, 0.18, -1.74), "#e0303a", "rubber");
    Bc.add(tube([[-0.5, 0.25, z0 - 0.01], [-0.55, 0.03, z0 - 0.2], [-0.8, 0.03, -1.2], [-1.0, 0.03, HD_BACK_Z + 0.2], [-1.05, 0.25, HD_BACK_Z + 0.03]], 0.018), "#2a2434", "rubber");
    Bc.add(tube([[0.55, 0.3, z0 - 0.01], [0.6, 0.03, z0 - 0.22], [1.0, 0.03, -1.15], [1.6, 0.04, -1.6], [1.85, 0.14, -1.74]], 0.018), "#3a84c0", "rubber");
    Bc.build(r);
    // blank sticky notes on the monitor frame + the wall clock without numbers
    const fz = MON_C[2] + 0.047;
    const notes: [number, number, number, string][] = [[-MON_W / 2 + 0.03, MON_H / 2 - 0.01, 0.12, "#ffe46a"], [MON_W / 2 - 0.02, MON_H / 2 - 0.03, -0.1, "#ff9ac0"], [MON_W / 2 - 0.01, -MON_H / 2 + 0.05, 0.08, "#9ae8b8"]];
    notes.forEach(([dx, dy, rot, col], i) => { const n = mk(new THREE.PlaneGeometry(0.085, 0.085), texMat(noteTex(col), 0.3), false); n.position.set(MON_C[0] + dx, MON_C[1] + dy, fz + 0.002 * i); n.rotation.z = rot; r.add(n); });
    const clk = new THREE.Group(); clk.position.set(MON_C[0], 2.42, HD_BACK_Z + 0.04); r.add(clk);
    const Bk = new Batch(0.25); Bk.add(new THREE.TorusGeometry(0.15, 0.022, 10, 40), "#2aa8a0", "gloss"); Bk.build(clk);
    const face = mk(new THREE.CircleGeometry(0.145, 40), texMat(clockTex(), 0.32), false); face.position.z = -0.005; clk.add(face);
    const Bh = new Batch(0.2);
    Bh.add(rbox(0.016, 0.08, 0.006, 0.003).translate(0, 0.036, 0.004).rotateZ(-0.6), BZ_PAL.ink, "paint");
    Bh.add(rbox(0.012, 0.11, 0.006, 0.003).translate(0, 0.05, 0.008).rotateZ(1.9), BZ_PAL.ink, "paint");
    Bh.build(clk);
    r.traverse((o) => { o.frustumCulled = false; });
  }
}
