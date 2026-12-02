// OWNER: agent b (interior). THE BATHROOM SINK (shot 6; SINK_AT = the vanity's base centre, counter top SINK_Y). THE CAMERA IS
// THE MIRROR, so we see the sink from its mirror side: the counter + basin low in the frame, BEAN behind it. A pastel-teal
// vanity with two doors + round knobs, a white rounded counter top, a white ceramic basin sunk into it (glossy, a chrome drain,
// a drop of water), a chrome tap at the basin's back edge (low: nothing rises above y 0.9 at z > 0.6 = BATHD's camera space),
// on the counter's mirror-side corners: a glass tumbler with a spare green toothbrush (BEAN's own brush is cast's, in his
// hand), a toothpaste tube with a curl of paste at its nozzle, a soap dish + a soap bar, a little rubber duck. Everything sits
// below BEAN's chest line and clear of his face.
import * as THREE from "three";
import { BATH, V3, SINK_L, SINK_Y } from "./story";
import { Batch, glassMat, cylY, sph, rod3 } from "./body_mat";
import { rbox, TAU } from "./body_kit";
import { NOINK } from "../bridge/ink";

const at = (o: V3, x: number, y: number, z: number): V3 => [o[0] + x, o[1] + y, o[2] + z];
export class BathProps {
  root = new THREE.Group();
  constructor() {
    const S = at(BATH, ...SINK_L), T = SINK_Y, B = new Batch(0.34), g = this.root, W = 0.86, D = 0.44;
    g.position.set(...S);
    // ---- the vanity (local: x across, z toward the mirror = +z) ----
    B.add(rbox(W - 0.04, T - 0.23, D - 0.04, 0.02).translate(0, 0.06 + (T - 0.23) / 2, 0), "#8fd0c4", "gloss");
    // the apron round the top (hollow inside: the basin hangs in there)
    for (const sz of [-1, 1]) B.add(rbox(W - 0.04, 0.16, 0.03, 0.01).translate(0, T - 0.12, sz * (D / 2 - 0.035)), "#8fd0c4", "gloss");
    for (const sx of [-1, 1]) B.add(rbox(0.03, 0.16, D - 0.04, 0.01).translate(sx * (W / 2 - 0.035), T - 0.12, 0), "#8fd0c4", "gloss");
    B.add(rbox(W - 0.06, 0.06, D - 0.06, 0.01).translate(0, 0.03, -0.01), "#5a8a84", "paint");      // the kick plinth (recessed)
    for (const sx of [-1, 1]) {
      // two doors on the BEAN side (-z) + the mirror side (+z) gets a plain panel
      B.add(rbox(W / 2 - 0.06, T - 0.22, 0.015, 0.01).translate(sx * (W / 4 - 0.005), 0.08 + (T - 0.22) / 2 + 0.02, -D / 2 + 0.012), "#a8e0d6", "gloss");
      B.add(sph(0.022, sx * 0.05, 0.6, -D / 2 + 0.0, 1, 1, 0.8, 12), "#e2b04a", "brass");
      B.add(rbox(W / 2 - 0.06, T - 0.22, 0.015, 0.01).translate(sx * (W / 4 - 0.005), 0.08 + (T - 0.22) / 2 + 0.02, D / 2 - 0.012), "#a8e0d6", "gloss");
    }
    // ---- the counter top with a hole (four slabs round the basin opening) ----
    const top = T - 0.04, bw = 0.46, bd = 0.3, bz = -0.03;   // basin opening w x d, centred at z bz
    { const sh = new THREE.Shape(), r = 0.03, x0 = -W / 2, y0 = -D / 2;
      sh.moveTo(x0 + r, y0); sh.lineTo(-x0 - r, y0); sh.quadraticCurveTo(-x0, y0, -x0, y0 + r); sh.lineTo(-x0, -y0 - r); sh.quadraticCurveTo(-x0, -y0, -x0 - r, -y0); sh.lineTo(x0 + r, -y0); sh.quadraticCurveTo(x0, -y0, x0, -y0 - r); sh.lineTo(x0, y0 + r); sh.quadraticCurveTo(x0, y0, x0 + r, y0);
      const hole = new THREE.Path(); hole.absellipse(0, -bz, bw / 2, bd / 2, 0, TAU, true, 0); sh.holes.push(hole);
      const tg = new THREE.ExtrudeGeometry(sh, { depth: 0.04, bevelEnabled: true, bevelThickness: 0.006, bevelSize: 0.006, bevelSegments: 2, curveSegments: 40 });
      tg.rotateX(-Math.PI / 2); tg.translate(0, top + 0.0, 0); B.add(tg, "#fbfaf6", "gloss"); }
    // the basin bowl: a lathe (rim lip on the counter, bowl down to a drain), ellipse-scaled to the opening
    const prof: THREE.Vector2[] = [];
    for (let i = 0; i <= 14; i++) { const u = i / 14, a = u * Math.PI / 2; prof.push(new THREE.Vector2(0.02 + Math.cos(a) * 0.21, -Math.sin(a) * 0.15)); }
    const bowlIn = new THREE.LatheGeometry(prof.reverse(), 48); bowlIn.scale(1, 1, bd / bw); bowlIn.translate(0, T + 0.002, bz);
    const bowlMat = new THREE.MeshPhongMaterial({ color: "#f4f6fa", specular: "#ffffff", shininess: 120, side: THREE.DoubleSide, emissive: new THREE.Color(0.25, 0.27, 0.3) });
    const bowl = new THREE.Mesh(bowlIn, bowlMat); bowl.frustumCulled = false; bowl.receiveShadow = true; g.add(bowl);
    // the basin opening: the counter's top face is cut visually by a white rim ring + the bowl (a dark gap would read as a hole)
    B.add(new THREE.TorusGeometry(0.235, 0.014, 10, 48).rotateX(Math.PI / 2).scale(1, 1, bd / bw).translate(0, T + 0.004, bz), "#ffffff", "gloss");
    B.add(cylY(0.028, 0.006, 0, T - 0.145, bz, 20), "#cfd4de", "chrome");
    B.add(cylY(0.012, 0.007, 0, T - 0.143, bz, 12), "#3a3a44", "gloss");
    // ---- the chrome tap at the basin's back (mirror side), low: spout top y ~ T + 0.15 ----
    const tz = bz + bd / 2 + 0.05;
    B.add(cylY(0.03, 0.02, 0, T + 0.01, tz, 20), "#dfe4ee", "chrome");
    B.add(cylY(0.022, 0.12, 0, T + 0.07, tz, 16), "#dfe4ee", "chrome");
    B.add(new THREE.TorusGeometry(0.06, 0.016, 10, 20, Math.PI).rotateY(Math.PI / 2).translate(0, T + 0.13, tz - 0.06), "#dfe4ee", "chrome");
    B.add(sph(0.018, 0, T + 0.07, tz - 0.12, 1, 0.6, 1, 10), "#dfe4ee", "chrome");
    for (const sx of [-1, 1]) {
      B.add(cylY(0.022, 0.05, sx * 0.13, T + 0.025, tz, 14), "#dfe4ee", "chrome");
      for (let k = 0; k < 4; k++) { const a = (k / 4) * TAU + Math.PI / 4; B.add(rod3([sx * 0.13, T + 0.06, tz], [sx * 0.13 + Math.cos(a) * 0.04, T + 0.06, tz + Math.sin(a) * 0.04], 0.008, 6), "#dfe4ee", "chrome"); }
      B.add(sph(0.012, sx * 0.13, T + 0.066, tz, 1, 1, 1, 8), sx < 0 ? "#e8242c" : "#3a8ae8", "gloss");
    }
    // ---- the counter clutter (mirror-side corners; low) ----
    // a glass tumbler with a spare green toothbrush leaning in it (top y ~ T + 0.17)
    const gx = -0.31, gz = 0.12;
    const tumb = new THREE.Mesh(cylY(0.04, 0.1, gx, T + 0.05, gz, 20, 0.035), glassMat("#d8f4ff", 0.28, 0.6, "nstumb")); tumb.layers.set(NOINK); tumb.renderOrder = 4; g.add(tumb);
    B.add(rod3([gx + 0.005, T + 0.01, gz], [gx - 0.035, T + 0.16, gz + 0.02], 0.007, 8), "#58c27a", "gloss");
    B.add(rbox(0.016, 0.03, 0.012, 0.004).translate(gx - 0.035, T + 0.155, gz + 0.03), "#fffaf0", "paint");
    // the toothpaste tube (lying, a curl of paste at its open nozzle)
    const px = 0.26, pz = 0.12;
    { const tube = new THREE.CylinderGeometry(0.025, 0.03, 0.17, 16); tube.scale(1, 1, 0.55); tube.rotateZ(Math.PI / 2); tube.rotateY(0.35); tube.translate(px, T + 0.018, pz); B.add(tube, "#fffaf0", "gloss"); }
    { const band = new THREE.CylinderGeometry(0.0255, 0.028, 0.05, 16); band.scale(1, 1, 0.56); band.rotateZ(Math.PI / 2); band.rotateY(0.35); band.translate(px - 0.03, T + 0.018, pz + 0.011); B.add(band, "#3a8ae8", "gloss"); }
    { const cap = new THREE.CylinderGeometry(0.012, 0.014, 0.03, 12); cap.rotateZ(Math.PI / 2); cap.rotateY(0.35); cap.translate(px - 0.1, T + 0.014, pz + 0.035); B.add(cap, "#e8242c", "gloss"); }
    B.add(sph(0.014, px - 0.125, T + 0.016, pz + 0.045, 1.2, 0.8, 1, 10), "#ffffff", "gloss"); B.add(sph(0.01, px - 0.14, T + 0.022, pz + 0.05, 1, 0.8, 1, 8), "#9ae0ff", "gloss");
    // the soap dish + soap bar (BEAN side, right)
    B.add(rbox(0.12, 0.016, 0.08, 0.008).translate(0.3, T + 0.008, -0.13), "#ffd0e0", "gloss"); B.add(rbox(0.085, 0.03, 0.05, 0.014).translate(0.3, T + 0.03, -0.13), "#fff4c8", "gloss");
    // a little rubber duck (BEAN side, left)
    const dx = -0.33, dz = -0.12;
    B.add(sph(0.045, dx, T + 0.04, dz, 1.2, 0.85, 1, 16), "#ffd23a", "gloss"); B.add(sph(0.03, dx + 0.035, T + 0.09, dz + 0.0, 1, 1, 1, 14), "#ffd23a", "gloss");
    B.add(sph(0.014, dx + 0.065, T + 0.085, dz, 1.4, 0.5, 1, 8), "#ff8a2a", "gloss"); B.add(sph(0.006, dx + 0.05, T + 0.1, dz + 0.02, 1, 1, 1, 6), "#241726", "gloss"); B.add(sph(0.006, dx + 0.05, T + 0.1, dz - 0.02, 1, 1, 1, 6), "#241726", "gloss");
    // a drop of water on the counter
    const drop = new THREE.Mesh(sph(0.012, 0.12, T + 0.003, -0.15, 1, 0.3, 1, 10), glassMat("#cfeeff", 0.5, 0.6, "nsdrop")); drop.layers.set(NOINK); g.add(drop);
    B.build(g);
    g.traverse((o) => { o.frustumCulled = false; });
  }
  update(_id: number, _t: number) { /* static */ }
}
