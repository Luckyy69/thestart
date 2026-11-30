// OWNER: agent a (sets). THE BALLET STAGE (local to STAGE, sets_layout STAGED; shot 4, THE TURN): a small gorgeous theatre. A sprung
// honey deck with a grey-blue dance floor + spike tape, a cool-blue CYCLORAMA (soft gradient, stars, a painted moonlit skyline at
// its base), black legs + borders in the wings, a ground-row trough, a red-velvet proscenium with a gold-fringed valance + tied-back
// drapes, footlights along the apron, the pit rail + a dark orchestra pit + the first rows of red seats (all crisp, just dark),
// fly battens with ropes, a dark loft ceiling + wing walls (so the camera rolls never see a void), a ghost light. The cameras only
// see a narrow portrait cone (deck, cyc, the dancer, the sun / moon, the scan): that is where the detail is. Own light rig (sets_trig):
// a warm low amber key from upstage-left (the world sun), a DEEP COOL BLUE wash from the wings, a warm spill from the house.
import * as THREE from "three";
import { STAGE, stageAt } from "./story";
import { STAGED } from "./sets_layout";
import { Bat, TRS, V3 as v3, lset, imat, curtain } from "./sets_kit";
import { dzPal } from "./sets_dzkit";
import * as DT from "./sets_dztex";
import { sunPropAt } from "./props";
import { trigAt, feedRig, lamp } from "./sets_trig";

const D = STAGED, W0 = D.x0, W1 = D.x1, CZ = D.cycZ, AZ = D.apronZ, PZ = D.prosZ, FLY = D.flyY;
const W = (x: number, y: number, z: number): [number, number, number] => [STAGE[0] + x, y, z];
const GOLD = "#e8b84a";

export class StageShell {
  root = new THREE.Group();
  private S = lset();
  private cycM!: THREE.ShaderMaterial;
  private foot!: THREE.ShaderMaterial;
  constructor() {
    const G = this.root, S = this.S, P = dzPal(S), b = new Bat(), c = new Bat();
    G.position.set(...STAGE);
    // ---------------- the deck + the apron lip ----------------
    {
      const g = new THREE.PlaneGeometry(W1 - W0, AZ - CZ); g.rotateX(-Math.PI / 2); g.translate((W0 + W1) / 2, 0, (CZ + AZ) / 2);
      b.add(g, imat(S, { map: DT.deckTex(), rep: [1, 1], spec: 34, specK: 0.22, rim: 0.05 }));
      b.box(P.wood, W0, -0.32, CZ, W1, -0.004, AZ + 0.05, "#a8703e");                                                                    // the deck's skirt + lip
      b.box(P.brass, W0, -0.012, AZ + 0.04, W1, 0.004, AZ + 0.09, GOLD);                                                                   // brass nosing
      b.box(P.black, W0 - 1.5, -3.0, CZ - 0.5, W1 + 1.5, -0.33, AZ + 0.02, "#10122a");                                                    // under-stage dark
    }
    // ---------------- the cyclorama + a ground row (a low trough that washes it from below) ----------------
    {
      const g = new THREE.PlaneGeometry(11.2, FLY);
      this.cycM = imat(S, { map: DT.cycTex(), rep: [1, 1], self: [0.78, 0.84, 1.0], rim: 0 });
      b.add(g, this.cycM, TRS(0, FLY / 2, CZ));
      b.box(P.black, W0 - 0.6, 0, CZ + 0.01, W1 + 0.6, 0.28, CZ + 0.34, "#12142a");
      for (let i = 0; i < 12; i++) c.box(P.brass, W0 - 0.3 + i * 0.8, 0.02, CZ + 0.345, W0 - 0.3 + i * 0.8 + 0.5, 0.06, CZ + 0.35, "#c8923a");
      b.box(P.black, W0 - 1.5, 0, CZ - 0.6, W1 + 1.5, FLY + 2, CZ - 0.02, "#0a0c1c");                                                    // the wall behind the cyc
    }
    // ---------------- legs + borders (black serge, receding; the farthest is the narrowest) + the wing walls + the loft ----------------
    const LEGS: [number, number][] = [[-0.7, 2.9], [-2.3, 2.6], [-3.9, 2.3]];
    for (const [z, inner] of LEGS) for (const sd of [-1, 1]) {
      const x0 = sd > 0 ? inner : -W1 - 1.2, x1 = sd > 0 ? W1 + 1.2 : -inner;
      c.add(curtain(x0, x1, 0, FLY + 0.6, z, 0.05, 11, z * 3 + sd), P.black, undefined, "#ffffff");
    }
    LEGS.forEach(([z], i) => c.add(curtain(-W1 - 1.2, W1 + 1.2, 5.3 + 0.3 * (2 - i), FLY + 1.2, z, 0.04, 9, z), P.black, undefined, "#ffffff"));
    for (const sd of [-1, 1]) {
      b.box(P.black, sd * (W1 + 1.3) - 0.1, -3, CZ - 0.6, sd * (W1 + 1.3) + 0.1, FLY + 2, AZ + 4.5, "#1c2038");                         // wing / house side walls
      for (const [z, w] of [[-4.5, 0.5], [-2.9, 0.5], [-1.3, 0.5], [0.3, 0.5]]) b.box(P.metal, sd * (W1 + 1.2) - 0.05, 0, z, sd * (W1 + 1.2) + 0.05, FLY, z + w * 0.4, "#3a3f5e");   // pipe-rail stanchions on the wall
    }
    b.box(P.black, W0 - 1.5, FLY + 1.2, CZ - 0.6, W1 + 1.5, FLY + 1.3, AZ + 4.5, "#161830");                                              // the loft ceiling
    // ---------------- the proscenium: red-velvet pillars + a valance header with a gold fringe + tied-back drapes ----------------
    {
      for (const sd of [-1, 1]) {
        c.box(P.velvet, sd * (D.prosW / 2) - 0.0 + (sd > 0 ? 0 : -1.5), 0, PZ - 0.25, sd * (D.prosW / 2) + (sd > 0 ? 1.5 : 0), D.prosH + 1.8, PZ + 0.25, "#ffffff");
        c.box(P.brass, sd * (D.prosW / 2) + (sd > 0 ? -0.06 : 0.0), 0, PZ + 0.25, sd * (D.prosW / 2) + (sd > 0 ? 0.0 : 0.06), D.prosH + 1.8, PZ + 0.29, GOLD);            // gold inner trim
        c.cyl(P.brass, 0.1, 0.1, 6, 10, TRS(sd * (D.prosW / 2 + 0.16), 3, PZ + 0.32), GOLD);
        c.add(curtain(sd > 0 ? D.prosW / 2 - 1.15 : -D.prosW / 2, sd > 0 ? D.prosW / 2 : -D.prosW / 2 + 1.15, 0.1, D.prosH, PZ - 0.1, 0.16, 9, 5 + sd), P.velvet, undefined, "#ffffff");   // the tied-back drape
        c.torus(P.brass, 0.42, 0.04, TRS(sd * (D.prosW / 2 - 0.55), 2.1, PZ + 0.05, 0, Math.PI / 2), GOLD, Math.PI * 2, 8);
        for (let k = 0; k < 4; k++) c.rod(P.brass, v3(sd * (D.prosW / 2 - 0.55) + (k - 1.5) * 0.06, 2.0, PZ + 0.05), v3(sd * (D.prosW / 2 - 0.55) + (k - 1.5) * 0.06, 1.62, PZ + 0.05), 0.012, 5, GOLD);
      }
      c.box(P.velvet, -D.prosW / 2 - 1.5, D.prosH, PZ - 0.25, D.prosW / 2 + 1.5, D.prosH + 1.8, PZ + 0.25, "#ffffff");                       // header
      c.add(curtain(-D.prosW / 2, D.prosW / 2, D.prosH - 0.9, D.prosH + 0.02, PZ + 0.3, 0.2, 7, 2.2), P.velvet, undefined, "#ffffff");          // the valance swag
      c.box(P.brass, -D.prosW / 2, D.prosH - 0.95, PZ + 0.28, D.prosW / 2, D.prosH - 0.88, PZ + 0.34, GOLD);                                  // gold fringe band
      for (let i = 0; i < 40; i++) c.rod(P.brass, v3(-D.prosW / 2 + 0.09 + i * (D.prosW / 40) * 1.0, D.prosH - 0.95, PZ + 0.33), v3(-D.prosW / 2 + 0.09 + i * (D.prosW / 40), D.prosH - 1.12, PZ + 0.33), 0.012, 4, GOLD);
      c.add(new THREE.CircleGeometry(0.3, 6), P.brass, TRS(0, D.prosH + 0.9, PZ + 0.27), GOLD);                                                 // a crest medallion
    }
    // ---------------- footlights along the apron + the pit rail + the dark orchestra pit + the first rows of seats ----------------
    {
      this.foot = imat(S, { em: [2.4, 1.7, 0.9] });
      c.box(P.metal, -3.4, 0.0, AZ - 0.3, 3.4, 0.1, AZ - 0.04, "#2a2a3a");
      for (let i = 0; i < 17; i++) c.add(new THREE.SphereGeometry(0.05, 10, 6, 0, Math.PI * 2, 0, Math.PI / 2), this.foot, TRS(-3.2 + i * 0.4, 0.1, AZ - 0.17), "#ffffff");
      const pitY = -1.9;
      c.box(P.black, W0, pitY - 0.1, AZ + 0.12, W1, pitY, AZ + 2.4, "#101226");
      c.box(P.cloth, W0, pitY, AZ + 0.12, W1, 0.0, AZ + 0.13, "#14162e");                                                                  // the pit's front wall
      c.box(P.cloth, W0, -0.62, AZ + 2.3, W1, 0.7, AZ + 2.42, "#4a1030");                                                                  // the pit rail (padded)
      for (let i = 0; i < 12; i++) c.box(P.brass, W0 + 0.2 + i * 0.75, 0.7, AZ + 2.28, W0 + 0.24 + i * 0.75, 0.74, AZ + 2.44, GOLD);
      c.rod(P.brass, v3(W0, 0.72, AZ + 2.36), v3(W1, 0.72, AZ + 2.36), 0.03, 8, GOLD);
      for (let i = 0; i < 4; i++) { const x = -2.4 + i * 1.6; c.rod(P.metal, v3(x, pitY, AZ + 1.2), v3(x, pitY + 1.0, AZ + 1.2), 0.012, 4, "#8a8a9a"); c.rbox(P.paint, 0.4, 0.3, 0.02, 0.01, TRS(x, pitY + 1.15, AZ + 1.2, 0, -0.5), "#ece4d0"); c.sph(imat(S, { em: [1.8, 1.3, 0.6] }), TRS(x, pitY + 1.34, AZ + 1.12, 0, 0, 0, 0.03), 6, "#ffffff"); }
      const sm = P.velvet;
      for (let row = 0; row < 3; row++) for (let i = -5; i <= 5; i++) {
        const x = i * 0.62, z = AZ + 3.3 + row * 0.95, y = -0.8 + row * 0.2;
        c.rbox(sm, 0.52, 0.12, 0.5, 0.04, TRS(x, y + 0.34, z), "#ffffff"); c.rbox(sm, 0.52, 0.62, 0.1, 0.04, TRS(x, y + 0.66, z + 0.34), "#ffffff");
        c.box(P.black, x - 0.01, y, z - 0.05, x + 0.01, y + 0.34, z + 0.05, "#1a1a2a");
      }
      c.box(P.black, W0 - 1, -1.2, AZ + 2.4, W1 + 1, -0.8, AZ + 7, "#0e1024");                                                           // the house floor
    }
    // ---------------- the fly loft: battens + ropes + a lone ghost light (the theatre's night-light, a gag) ----------------
    {
      for (const z of [-0.5, -2.0, -3.5]) { c.rod(P.metal, v3(W0 - 1, FLY - 0.35, z), v3(W1 + 1, FLY - 0.35, z), 0.05, 8, "#6a6a82"); for (const x of [-3.5, -1.2, 1.2, 3.5]) c.rod(P.cloth, v3(x, FLY - 0.35, z), v3(x, FLY + 1.2, z), 0.012, 4, "#c8b890"); }
      const gx = -1.1, gz = -0.15;
      c.rod(P.metal, v3(gx, 0, gz), v3(gx, 1.1, gz), 0.02, 6, "#4a4a5a"); c.cyl(P.metal, 0.12, 0.12, 0.03, 12, TRS(gx, 0.015, gz), "#4a4a5a");
      c.rod(P.metal, v3(gx - 0.1, 0.0, gz), v3(gx, 0.4, gz), 0.014, 4, "#4a4a5a"); c.rod(P.metal, v3(gx + 0.1, 0.0, gz), v3(gx, 0.4, gz), 0.014, 4, "#4a4a5a");
      c.sph(imat(S, { em: [2.6, 2.2, 1.4] }), TRS(gx, 1.17, gz, 0, 0, 0, 0.075), 10, "#ffffff"); c.add(new THREE.SphereGeometry(0.11, 12, 8), P.glass, TRS(gx, 1.17, gz), "#fff4d0");
    }
    b.build(G, false); c.build(G, true);
    G.traverse((o) => { o.frustumCulled = false; });
  }
  update(id: number, t: number, f: number) {
    const rg = trigAt(id, f), st = stageAt(id, t), sp = sunPropAt(id, t);
    this.root.visible = true;
    // the cyc's brightness: a touch warmer while the sun crosses, then moon-cool
    const wm = Math.min(1, st.day * 2) * (1 - Math.min(1, Math.max(0, st.day * 2 - 1)));
    (this.cycM.uniforms.uSelf.value as THREE.Vector3).set(0.78 + 0.16 * wm, 0.84 + 0.02 * wm, 1.0 - 0.22 * wm);
    (this.foot.uniforms.uEm.value as THREE.Vector3).set(2.4 * rg.em, 1.7 * rg.em, 0.9 * rg.em);
    const lightP = st.day >= 0.5 ? sp.moon : sp.sun, warm = st.day < 0.5 && st.day > 0;
    const L = [
      lamp(W(0.0, 5.4, 2.6), rg, 0.55, 7.0, [1.0, 0.9, 0.72]),                                         // the follow spot's warm spill on the deck
      { p: v3(...W(-3.7, 2.4, -1.6)), c: [rg.fill[0] * 1.0, rg.fill[1] * 1.3, rg.fill[2] * 1.7] as [number, number, number], r: 5.5 },   // the cool wing washes
      { p: v3(...W(3.7, 2.4, -1.6)), c: [rg.fill[0] * 1.0, rg.fill[1] * 1.3, rg.fill[2] * 1.7] as [number, number, number], r: 5.5 },
      { p: v3(...W(0.0, 3.0, -4.3)), c: [rg.fill[0] * 1.0, rg.fill[1] * 1.4, rg.fill[2] * 2.0] as [number, number, number], r: 6.0 },
      lamp(W(0.0, 0.5, 1.3), rg, 0.35, 3.0, [1.0, 0.76, 0.5]),                                          // footlights
      { p: v3(lightP[0], lightP[1], lightP[2] + 0.4), c: (warm ? [1.5, 1.0, 0.45] : [0.5, 0.6, 1.2]) as [number, number, number], r: 4.5 },                                    // the flown sun / moon
      lamp(W(-1.1, 1.2, -0.15), rg, 0.25, 1.6, [1, 0.85, 0.6]),                                        // the ghost light
    ];
    feedRig(this.S, id, rg, t, STAGE, [W0 - 1.5, -1.0, CZ - 0.6], [W1 + 1.5, FLY, 5], L, 0.6);
  }
}
