// OWNER: agent b (interior). THE PARK props (WORLD coords = PARK local; shots 1, 2, 4 golden, 8 dusk). Nothing enters PARKD's
// camera space (|x| < 1.2, z 0.6..6.4, y 0.9..2.2) and nothing taller than 0.5 m stands within 0.8 m of BEAN_L except the
// lamppost. Positions (local to PARK), all beside the POV's first 12 m:
//   THE LAMPPOST (LAMP_AT; LAMP_H tall): a classic green cast-iron park lamp: a fluted plinth, a tapered pole (r ~0.062 at
//     y 1.3 = where BEAN's head meets it), collar rings, a ladder crossbar, a four-paned lantern with a crown + finial. Its glass
//     glows warm at dusk (shot 8). On endAt.bonk (935) the pole QUIVERS (a damped wobble about the plinth, never a pop) and the
//     lamp FLICKERS ONCE (off 938-942, then a dim 946-950: >= 4 frames per state). lampOn(id, f) exports the lamp level so
//     sets / lightfx can dip the light pool in step.
//   two more lampposts down the path (x -1.45 z -9.5, x 1.45 z -17): lit at dusk.
//   the ICE-CREAM CART (3.2, -6.5; side panel turned to the POV): mint body + painted cones panel (no name), striped scalloped
//     canopy on four poles, a giant cone on top, big spoked wheels, a push bar, freezer lids.
//   BENCH 1 (left, x -1.75 z -2.2, facing the path) with a red BALLOON tied to its arm (bobbing); a LITTER BIN by it (x -1.7 z
//     -1.3); BENCH 2 (right, x 2.05 z -11, facing the path); a DRINKING FOUNTAIN (x -1.75 z -6.1, a stone column + a bowl + a
//     glassy water arc); a KITE high on the right (shots 1, 2, 4 only: the dusk frame stays clean behind the BONK).
import * as THREE from "three";
import { PARK, V3, LAMP_L, LAMP_H, endAt, SHOTS, FPS } from "./story";
import { Batch, tmat, glassMat, cylY, cylX, sph, rod3, boxG, sweep } from "./body_mat";
import { rbox, TAU } from "./body_kit";
import { NOINK } from "../bridge/ink";
import { cartPanelTex, canopyTex } from "./props_art";

const at = (o: V3, x: number, y: number, z: number): V3 => [o[0] + x, o[1] + y, o[2] + z];
const IRON = "#2f5a40", IRON_DK = "#1f3e2c", GOLD = "#e2b04a";
/** the lamp level (0 off .. 1 lit) of the hero lamppost: lit at dusk, one flicker after the BONK */
export const lampOn = (id: number, f: number) => {
  if (SHOTS[id - 1].look !== "dusk") return 0;
  if (f >= 938 && f < 942) return 0.08;
  if (f >= 946 && f < 950) return 0.55;
  return 1;
};

// ---------------------------------------------------------------- the lamppost
const buildLamp = (B: Batch, Bt: Batch, glass: THREE.Mesh[], root: THREE.Object3D, x: number, z: number, top: THREE.Group) => {
  // the plinth (static), everything above it in `top` (pivots for the wobble at the plinth top)
  B.add(cylY(0.2, 0.06, x, 0.03, z, 8), IRON_DK, "gloss");
  B.add(cylY(0.16, 0.3, x, 0.21, z, 16, 0.12), IRON, "gloss");
  for (let k = 0; k < 8; k++) { const a = (k / 8) * TAU; B.add(boxG(0.02, 0.24, 0.02, x + Math.cos(a) * 0.15, 0.2, z + Math.sin(a) * 0.15).rotateY(0), IRON_DK, "gloss"); }
  B.add(cylY(0.13, 0.05, x, 0.385, z, 16), GOLD, "brass");
  top.position.set(x, 0.41, z);
  const H = LAMP_H - 0.41;
  Bt.add(cylY(0.072, H - 0.42, 0, (H - 0.42) / 2, 0, 16, 0.05), IRON, "gloss");          // pole r 0.072 -> 0.05
  for (const y of [0.05, 0.6, 1.55, H - 0.55]) Bt.add(new THREE.TorusGeometry(0.075 - y * 0.008, 0.018, 8, 20).rotateX(Math.PI / 2).translate(0, y, 0), GOLD, "brass");
  Bt.add(cylX(0.016, 0.5, 0, H - 0.72, 0, 8), IRON, "gloss");                               // the ladder crossbar
  for (const sx of [-1, 1]) Bt.add(sph(0.03, sx * 0.25, H - 0.72, 0, 1, 1, 1, 10), GOLD, "brass");
  // the lantern: a base cup, 4 corner posts, the glass, a crown, a finial
  const ly = H - 0.42;
  Bt.add(cylY(0.09, 0.06, 0, ly + 0.03, 0, 4, 0.06).rotateY(Math.PI / 4), IRON, "gloss");
  for (let k = 0; k < 4; k++) { const a = (k / 4) * TAU + Math.PI / 4; Bt.add(rod3([Math.cos(a) * 0.1, ly + 0.06, Math.sin(a) * 0.1], [Math.cos(a) * 0.15, ly + 0.36, Math.sin(a) * 0.15], 0.012, 6), IRON, "gloss"); }
  Bt.add(new THREE.ConeGeometry(0.21, 0.14, 4).rotateY(Math.PI / 4).translate(0, ly + 0.43, 0), IRON, "gloss");
  Bt.add(cylY(0.03, 0.06, 0, ly + 0.52, 0, 10), IRON, "gloss"); Bt.add(sph(0.035, 0, ly + 0.57, 0, 1, 1.2, 1, 10), GOLD, "brass");
  const g = new THREE.Mesh(new THREE.CylinderGeometry(0.145, 0.095, 0.3, 4, 1).rotateY(Math.PI / 4).translate(0, ly + 0.21, 0), new THREE.MeshBasicMaterial({ color: "#f4f0d8", toneMapped: false, transparent: true, opacity: 0.85 }));
  g.layers.set(NOINK); g.frustumCulled = false; top.add(g); glass.push(g);
  root.add(top);
};

export class ParkProps {
  root = new THREE.Group();
  private hero = new THREE.Group();
  private glass: THREE.Mesh[] = []; private glassHero: THREE.Mesh[] = [];
  private balloon = new THREE.Group(); private kite = new THREE.Group();
  constructor() {
    const R = this.root, B = new Batch(0.3), P = (x: number, y: number, z: number) => at(PARK, x, y, z);
    // ---- THE LAMPPOST (hero) + two more down the path ----
    const L = at(PARK, ...LAMP_L), Bh = new Batch(0.3);
    buildLamp(B, Bh, this.glassHero, R, L[0], L[2], this.hero); Bh.build(this.hero);
    for (const [x, z] of [[-1.45, -9.5], [1.45, -17]]) { const top = new THREE.Group(), Bt = new Batch(0.3); buildLamp(B, Bt, this.glass, R, PARK[0] + x, PARK[2] + z, top); Bt.build(top); }
    // ---- THE ICE-CREAM CART ----
    {
      const cart = new THREE.Group(), Bc = new Batch(0.34), [cx, , cz] = P(3.2, 0, -6.5);
      Bc.add(rbox(1.3, 0.62, 0.66, 0.06).translate(0, 0.66, 0), "#a8ecd4", "gloss");
      Bc.add(rbox(1.34, 0.06, 0.7, 0.02).translate(0, 0.99, 0), "#ff8ab0", "gloss");
      Bc.add(rbox(1.34, 0.05, 0.7, 0.02).translate(0, 0.35, 0), "#ff8ab0", "gloss");
      for (const x of [-0.38, 0, 0.38]) { Bc.add(cylY(0.13, 0.04, x, 1.04, 0, 24), "#fffaf0", "gloss"); Bc.add(sph(0.03, x, 1.07, 0, 1, 0.8, 1, 10), "#cfd4de", "chrome"); }
      for (const sz of [-1, 1]) {
        Bc.add(new THREE.TorusGeometry(0.28, 0.035, 10, 28).translate(-0.42, 0.3, sz * 0.36), "#2a2630", "gloss");
        Bc.add(cylX(0.05, 0.06, -0.42, 0.3, sz * 0.36, 16).rotateY(Math.PI / 2).translate(0, 0, 0), "#e2b04a", "brass");
        for (let k = 0; k < 8; k++) { const a = (k / 8) * TAU; Bc.add(rod3([-0.42, 0.3, sz * 0.36], [-0.42 + Math.cos(a) * 0.26, 0.3 + Math.sin(a) * 0.26, sz * 0.36], 0.008, 5), "#fffaf0", "paint"); }
        Bc.add(cylY(0.03, 0.3, 0.52, 0.18, sz * 0.24, 8), "#2a2630", "gloss");
      }
      Bc.add(rod3([0.62, 0.85, -0.3], [0.9, 1.05, -0.3], 0.02, 8), "#cfd4de", "chrome"); Bc.add(rod3([0.62, 0.85, 0.3], [0.9, 1.05, 0.3], 0.02, 8), "#cfd4de", "chrome");
      Bc.add(rod3([0.9, 1.05, -0.32], [0.9, 1.05, 0.32], 0.026, 10), "#ff8ab0", "gloss");
      for (const [x, z] of [[-0.6, -0.3], [0.6, -0.3], [-0.6, 0.3], [0.6, 0.3]]) Bc.add(cylY(0.018, 0.95, x, 1.5, z, 8), "#fffaf0", "gloss");
      Bc.add(rbox(1.5, 0.06, 0.86, 0.02).translate(0, 2.0, 0), "#ff6a98", "gloss");
      Bc.add(new THREE.ConeGeometry(0.11, 0.34, 18).rotateX(Math.PI).translate(0, 2.22, 0), "#f0b060", "gloss");
      Bc.add(sph(0.13, 0, 2.43, 0, 1, 0.9, 1, 20), "#ff9ab8", "gloss"); Bc.add(sph(0.04, 0.03, 2.56, 0, 1, 1, 1, 10), "#e8242c", "gloss");
      Bc.build(cart);
      const pan = new THREE.Mesh(new THREE.PlaneGeometry(1.18, 0.52), tmat(cartPanelTex(), "paint", 0.4)); pan.position.set(0, 0.66, 0.335); cart.add(pan);
      const pan2 = pan.clone(); pan2.rotation.y = Math.PI; pan2.position.z = -0.335; cart.add(pan2);
      // the scalloped striped valance round the canopy (4 sides)
      const ct = canopyTex(), vm = tmat(ct, "paint", 0.4, { alphaTest: 0.5, side: THREE.DoubleSide });
      for (const [w, x, z, ry] of [[1.5, 0, 0.43, 0], [1.5, 0, -0.43, Math.PI], [0.86, 0.75, 0, Math.PI / 2], [0.86, -0.75, 0, -Math.PI / 2]] as number[][]) {
        const g = new THREE.PlaneGeometry(w, 0.3); const uv = g.getAttribute("uv") as THREE.BufferAttribute; for (let i = 0; i < uv.count; i++) uv.setX(i, uv.getX(i) * w / 1.5 * 1.0);
        const m = new THREE.Mesh(g, vm); m.position.set(x, 1.86, z); m.rotation.y = ry; cart.add(m);
      }
      cart.position.set(cx, 0, cz); cart.rotation.y = -0.29; cart.traverse((o) => { o.castShadow = true; o.receiveShadow = true; }); R.add(cart);
    }
    // ---- benches ----
    const bench = (x: number, z: number, ry: number) => {
      const b = new THREE.Group(), Bb = new Batch(0.32);
      for (let k = 0; k < 4; k++) Bb.add(rbox(1.5, 0.035, 0.085, 0.012).translate(0, 0.45, -0.17 + k * 0.105), "#c8743a", "gloss");
      for (let k = 0; k < 3; k++) Bb.add(rbox(1.5, 0.085, 0.03, 0.012).translate(0, 0.6 + k * 0.11, -0.25 - k * 0.025).rotateX(0), "#c8743a", "gloss");
      for (const sx of [-1, 1]) {
        const sxx = sx * 0.68;
        const leg = sweep(new THREE.CatmullRomCurve3([new THREE.Vector3(sxx, 0, 0.2), new THREE.Vector3(sxx, 0.44, 0.16), new THREE.Vector3(sxx, 0.44, -0.2), new THREE.Vector3(sxx, 0.95, -0.32)]), 24, [[-0.025, -0.02], [0.025, -0.02], [0.025, 0.02], [-0.025, 0.02]], true);
        Bb.add(leg, IRON_DK, "gloss");
        Bb.add(rod3([sxx, 0, -0.22], [sxx, 0.44, -0.12], 0.022, 8), IRON_DK, "gloss");
        const arm = sweep(new THREE.CatmullRomCurve3([new THREE.Vector3(sxx, 0.45, 0.18), new THREE.Vector3(sxx, 0.66, 0.2), new THREE.Vector3(sxx, 0.68, 0.02), new THREE.Vector3(sxx, 0.66, -0.2)]), 20, [[-0.03, -0.018], [0.03, -0.018], [0.03, 0.018], [-0.03, 0.018]], true);
        Bb.add(arm, IRON, "gloss"); Bb.add(sph(0.035, sxx, 0.62, 0.2, 1, 1, 1, 10), IRON, "gloss");
      }
      Bb.build(b); b.position.set(...P(x, 0, z)); b.rotation.y = ry; b.traverse((o) => { o.castShadow = true; }); R.add(b); return b;
    };
    bench(-1.75, -2.2, Math.PI / 2);
    bench(2.05, -11, -Math.PI / 2);
    // the balloon tied to bench 1's path-side arm (bobbing on its string)
    {
      const Bb = new Batch(0.4); Bb.add(sph(0.16, 0, 0, 0, 1, 1.18, 1, 24), "#ff3a4a", "gloss"); Bb.add(new THREE.ConeGeometry(0.03, 0.05, 10).rotateX(Math.PI).translate(0, -0.2, 0), "#d8202e", "gloss"); Bb.add(sph(0.04, -0.06, 0.08, 0.11, 1, 1.3, 0.5, 8), "#ffb0b8", "gloss");
      Bb.build(this.balloon); R.add(this.balloon);
      const str = new THREE.Mesh(new THREE.BufferGeometry(), new THREE.MeshBasicMaterial({ color: "#3a3040" })); str.name = "str"; str.frustumCulled = false; R.add(str); this.balloon.userData.str = str;
    }
    // ---- the litter bin, the drinking fountain ----
    { const [x, , z] = P(-1.7, 0, -1.3);
      B.add(cylY(0.22, 0.7, x, 0.38, z, 20, 0.2), IRON, "gloss");
      for (let k = 0; k < 14; k++) { const a = (k / 14) * TAU; B.add(boxG(0.03, 0.62, 0.02, x + Math.cos(a) * 0.222, 0.38, z + Math.sin(a) * 0.222).rotateY(0), IRON_DK, "gloss"); }
      B.add(new THREE.TorusGeometry(0.22, 0.025, 8, 24).rotateX(Math.PI / 2).translate(x, 0.73, z), GOLD, "brass");
      B.add(cylY(0.04, 0.06, x, 0.03, z, 10), IRON_DK, "gloss");
      B.add(new THREE.IcosahedronGeometry(0.06, 0).translate(x + 0.05, 0.76, z), "#fffaf0", "paint"); }
    { const [x, , z] = P(-1.75, 0, -6.1);
      B.add(cylY(0.22, 0.08, x, 0.04, z, 16), "#c8bca8", "matte");
      B.add(cylY(0.12, 0.7, x, 0.43, z, 12, 0.14), "#d8ccb8", "matte");
      B.add(cylY(0.26, 0.1, x, 0.85, z, 24, 0.16), "#d8ccb8", "matte");
      B.add(cylY(0.22, 0.02, x, 0.895, z, 24), "#6ab8e8", "gloss");
      B.add(cylY(0.025, 0.08, x + 0.12, 0.93, z, 10), "#cfd4de", "chrome");
      const arc = new THREE.Mesh(new THREE.TubeGeometry(new THREE.QuadraticBezierCurve3(new THREE.Vector3(x + 0.12, 0.97, z), new THREE.Vector3(x + 0.04, 1.1, z), new THREE.Vector3(x - 0.06, 0.9, z)), 16, 0.012, 8), glassMat("#bfe8ff", 0.6, 0.5, "nsfount"));
      arc.layers.set(NOINK); arc.renderOrder = 4; arc.frustumCulled = false; R.add(arc); }
    // ---- the kite (high, right; a tail of bows, its string down out of frame to the far lawn) ----
    {
      const Bk = new Batch(0.45), k = this.kite;
      const dia = new THREE.BufferGeometry(); dia.setAttribute("position", new THREE.Float32BufferAttribute([0, 0.7, 0, -0.45, 0.1, 0, 0, -0.55, 0, 0.45, 0.1, 0], 3)); dia.setIndex([0, 1, 2, 0, 2, 3, 0, 2, 1, 0, 3, 2]); dia.computeVertexNormals();
      const dia2 = dia.clone(); dia2.scale(0.98, 0.98, 1); dia2.translate(0, 0, 0.004);
      Bk.add(dia, "#ffd23a", "paint", THREE.DoubleSide);
      const half = new THREE.BufferGeometry(); half.setAttribute("position", new THREE.Float32BufferAttribute([0, 0.7, 0.006, 0, -0.55, 0.006, 0.45, 0.1, 0.006], 3)); half.setIndex([0, 1, 2, 0, 2, 1]); half.computeVertexNormals();
      Bk.add(half, "#ff4a6a", "paint", THREE.DoubleSide);
      Bk.add(rod3([0, 0.7, 0.01], [0, -0.55, 0.01], 0.012, 5), "#7a4a2a", "paint"); Bk.add(rod3([-0.45, 0.1, 0.01], [0.45, 0.1, 0.01], 0.012, 5), "#7a4a2a", "paint");
      for (let i = 0; i < 6; i++) { const y = -0.75 - i * 0.28, x = 0.12 * Math.sin(i * 1.3); Bk.add(new THREE.ConeGeometry(0.06, 0.1, 4).rotateZ(Math.PI / 2).translate(x - 0.05, y, 0), ["#3a8ae8", "#ff4a6a", "#58c27a"][i % 3], "paint"); Bk.add(new THREE.ConeGeometry(0.06, 0.1, 4).rotateZ(-Math.PI / 2).translate(x + 0.05, y, 0), ["#3a8ae8", "#ff4a6a", "#58c27a"][i % 3], "paint"); }
      Bk.build(k);
      const tail = new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3([0, 1, 2, 3, 4, 5, 6].map((i) => new THREE.Vector3(0.12 * Math.sin(i * 1.3), -0.55 - i * 0.28, 0))), 30, 0.006, 4), new THREE.MeshBasicMaterial({ color: "#3a3040" }));
      k.add(tail);
      const line = new THREE.Mesh(new THREE.TubeGeometry(new THREE.QuadraticBezierCurve3(new THREE.Vector3(0, -0.1, 0), new THREE.Vector3(1.5, -5, 3), new THREE.Vector3(4, -8.6, 9)), 40, 0.01, 4), new THREE.MeshBasicMaterial({ color: "#5a5060" }));
      k.add(line);
      k.position.set(...P(5.5, 8.6, -24)); k.rotation.set(0.15, -0.35, -0.2); k.traverse((o) => { o.castShadow = false; o.frustumCulled = false; }); R.add(k);
    }
    B.build(R);
    R.traverse((o) => { o.frustumCulled = false; });
  }
  update(id: number, t: number, f: number) {
    // the hero lamppost: the BONK wobble (a damped quiver about the plinth, tilting away from BEAN = +x)
    const tau = (f - 935) / FPS, E = endAt(id, t);
    const wob = id === 8 && tau > 0 ? Math.exp(-tau / 0.42) * Math.sin(tau * 26) : 0;
    this.hero.rotation.set(0.004 * wob, 0, -0.022 * wob - 0.006 * E.bonk);
    // the lamp glass: lit warm at dusk (+ the flicker); daytime a pale glass
    const on = lampOn(id, f), dusk = SHOTS[id - 1].look === "dusk";
    const set = (m: THREE.Mesh, k: number) => { const mm = m.material as THREE.MeshBasicMaterial; if (dusk) mm.color.setRGB(0.25 + 1.75 * k, 0.2 + 1.25 * k, 0.12 + 0.55 * k); else mm.color.set("#e8eef0"); mm.opacity = dusk ? 0.92 : 0.55; };
    this.glassHero.forEach((m) => set(m, on)); this.glass.forEach((m) => set(m, dusk ? 1 : 0));
    // the balloon bobs on its string (tied to bench 1's path-side arm)
    const A = at(PARK, -1.75 + 0.2, 0.66, -2.2 + 0.68), bob = Math.sin(t * 2.1) * 0.05, sw = Math.sin(t * 1.3 + 1) * 0.08;
    const bp = new THREE.Vector3(A[0] + 0.22 + sw, 1.72 + bob, A[2] + 0.12);
    this.balloon.position.copy(bp); this.balloon.rotation.z = -0.15 - sw;
    const str = this.balloon.userData.str as THREE.Mesh;
    if (!str.userData.f || str.userData.f !== f) { str.geometry.dispose(); str.geometry = new THREE.TubeGeometry(new THREE.QuadraticBezierCurve3(new THREE.Vector3(...A), new THREE.Vector3(A[0] + 0.05 + sw * 0.5, 1.2, A[2] + 0.08), bp.clone().add(new THREE.Vector3(0, -0.2, 0))), 20, 0.004, 4); str.userData.f = f; }
    this.kite.visible = SHOTS[id - 1].look !== "dusk";
    this.kite.rotation.z = -0.2 + 0.06 * Math.sin(t * 1.7);
  }
}
