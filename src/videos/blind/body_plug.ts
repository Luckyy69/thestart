// OWNER: agent b (interior). THE PLUG (eye; shot 5): the eye's cable socket = the optic disc.
//   - THE SOCKET PLATE (static, at PLUG_AT on the bare patch): a round cream enamel plate with a brass bezel, a ring of rivets and a deep
//     dark socket mouth; THE WIRES: ~30 thin coloured wires lying on the wall run in from the patch rim (where the sensor crowd stands)
//     and converge into the plate's edge (= every sensor reports into the cable).
//   - THE PLUG (moves: plugAt): a fat cream plug body with dark grip ribs + a domed face, two brass prongs that show in the gap while it
//     is LOOSE (eyeAt.loose: 12 cm out, jiggling on frame PAIRS, a little cant), slammed HOME at 433 (CHUNK) with a 1-frame squash.
//   - THE CABLE (the optic nerve): a thick braided pink-cream cable out of the plug's face, through a rubber boot, a fat droop down-right
//     (away from the fixer, who kicks from the left) into a collared sleeve in the wall at the patch's lower-right rim ("runs out through
//     the wall"); rebuilt per frame: it follows the plug and does a damped wobble after the CHUNK (eyeAt.cableWob).
import * as THREE from "three";
import { ctex } from "../bridge/paint";
import { EYE, OPTIC_L, PATCH_R, PLUG_OUT, BS_PAL, eyeAt } from "./story";
import { Batch, cylZ, torusZ, sph, tmat, pmat } from "./body_mat";
import { rodGeo } from "./body_kit";

const V = (x: number, y: number, z: number) => new THREE.Vector3(x, y, z);
export const braidTex = () => {
  const t = ctex("bs_braid", 256, 256, (g) => {
    g.fillStyle = BS_PAL.cable; g.fillRect(0, 0, 256, 256);
    // two interleaved strand sets (a braid): soft lighter strands + thin dark grooves
    for (const sd of [1, -1]) for (let i = -4; i < 8; i++) {
      const x0 = i * 64 + (sd < 0 ? 32 : 0);
      g.strokeStyle = sd > 0 ? "rgba(255,226,214,0.75)" : "rgba(214,140,140,0.55)"; g.lineWidth = 22;
      g.beginPath(); g.moveTo(x0, sd > 0 ? 0 : 256); g.lineTo(x0 + 256, sd > 0 ? 256 : 0); g.stroke();
      g.strokeStyle = "rgba(120,50,60,0.35)"; g.lineWidth = 4;
      g.beginPath(); g.moveTo(x0 + 13, sd > 0 ? 0 : 256); g.lineTo(x0 + 269, sd > 0 ? 256 : 0); g.stroke();
    }
  });
  t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(10, 1);
  return t;
};

export class Plug {
  root = new THREE.Group();
  private plug = new THREE.Group();
  private cable: THREE.Mesh; private cableMat: THREE.Material;
  private P0 = V(EYE[0] + OPTIC_L[0], OPTIC_L[1] - 0.1, OPTIC_L[2] + 0.05); // = PLUG_AT
  constructor(plugAt: [number, number, number]) {
    const P = V(...plugAt); this.P0.copy(P);
    const zW = EYE[2] + OPTIC_L[2]; // the wall (patch) surface
    // ---- the socket plate + the wires (static) ----
    const B = new Batch(0.28);
    B.add(cylZ(0.44, 0.06, P.x, P.y, P.z + 0.03, 48), BS_PAL.plug, "gloss");
    B.add(torusZ(0.44, 0.03, P.x, P.y, P.z + 0.05, 56, 10), BS_PAL.gold, "brass");
    B.add(torusZ(0.25, 0.035, P.x, P.y, P.z + 0.06, 48, 10), "#8a6a5a", "paint");
    B.add(cylZ(0.235, 0.02, P.x, P.y, P.z + 0.055, 40), "#1a0e1a", "matte");
    for (let i = 0; i < 12; i++) { const a = (i / 12) * Math.PI * 2 + 0.26; B.add(sph(0.024, P.x + Math.cos(a) * 0.36, P.y + Math.sin(a) * 0.36, P.z + 0.062, 1, 1, 0.6, 10), BS_PAL.gold, "brass"); }
    const WC = ["#d8404a", "#7a6ad8", "#5ad06a", "#5a8aff", "#ff6a5a", "#a85a8a"];
    for (let i = 0; i < 30; i++) {
      const a = (i / 30) * Math.PI * 2 + 0.11 * Math.sin(i * 7.3);
      if (Math.abs(a - Math.PI / 2) < 0.32 || Math.abs(a - 5.45) < 0.28) continue;            // behind the sign's posts / the cable sleeve
      const r0 = PATCH_R + 0.12, r1 = 0.43, bend = 0.12 * Math.sin(i * 3.7);
      const pts: THREE.Vector3[] = [];
      for (let k = 0; k <= 10; k++) {
        const u = k / 10, r = r0 + (r1 - r0) * u, aa = a + bend * Math.sin(Math.PI * u);
        pts.push(V(P.x + Math.cos(aa) * r, P.y + Math.sin(aa) * r, zW + 0.035 + (u > 0.85 ? (u - 0.85) * 0.25 : 0)));
      }
      for (let k = 0; k < 10; k++) B.add(rodGeo(pts[k], pts[k + 1], 0.014, 6), WC[i % WC.length], "gloss");
    }
    // the cable's wall sleeve (a collar) at the patch's lower-right rim
    const S = this.sleeve();
    B.add(new THREE.TorusGeometry(0.15, 0.045, 10, 32).translate(S.x, S.y, S.z + 0.03), "#8a6a5a", "rubber");
    B.add(cylZ(0.13, 0.04, S.x, S.y, S.z + 0.01, 28), "#1a0e1a", "matte");
    B.build(this.root);
    // ---- THE PLUG (local: z = out of the socket) ----
    const Q = new Batch(0.3), L = PLUG_OUT - 0.06;
    Q.add(cylZ(0.21, L, 0, 0, -L / 2, 40), BS_PAL.plug, "gloss");
    for (let i = 0; i < 4; i++) Q.add(torusZ(0.212, 0.022, 0, 0, -0.08 - i * 0.075, 40, 8), BS_PAL.plugDk, "rubber");
    Q.add(sph(0.21, 0, 0, 0, 1, 1, 0.28, 32), BS_PAL.plug, "gloss");
    Q.add(torusZ(0.205, 0.02, 0, 0, -L + 0.01, 40, 8), BS_PAL.gold, "brass");
    for (const sx of [-0.075, 0.075]) Q.add(cylZ(0.028, 0.2, sx, 0, -L - 0.08, 14), BS_PAL.gold, "brass");
    const boot = cylZ(0.1, 0.16, 0, 0, 0.08, 24, 0.082); boot.rotateX(0.85); boot.translate(0, -0.12, 0.0);
    Q.add(boot, "#6a4a5a", "rubber");                                                         // the cable boot (low on the face: the kick hits the face's centre)
    Q.build(this.plug);
    this.root.add(this.plug);
    this.cableMat = tmat(braidTex(), "paint", 0.22);
    this.cable = new THREE.Mesh(new THREE.BufferGeometry(), this.cableMat);
    this.cable.castShadow = true; this.cable.receiveShadow = true; this.cable.frustumCulled = false;
    this.root.add(this.cable);
    void pmat;
    this.root.traverse((o) => { o.frustumCulled = false; });
  }
  private sleeve() { const a = 5.45, r = PATCH_R + 0.02; return V(this.P0.x + Math.cos(a) * r, this.P0.y + 0.1 + Math.sin(a) * r, EYE[2] + OPTIC_L[2]); }
  update(id: number, t: number, out: number) {
    const E = eyeAt(id, t), f = t * 30;
    const squash = f >= 433 && f < 435 ? 0.9 : 1;
    const cant = E.loose * (0.05 + 0.03 * E.jig);
    this.plug.position.set(this.P0.x + 0.006 * E.jig * E.loose, this.P0.y, this.P0.z + out);
    this.plug.rotation.set(0.6 * cant, cant, 0.04 * E.jig * E.loose);
    this.plug.scale.set(1 / Math.sqrt(squash), 1 / Math.sqrt(squash), squash);
    this.plug.updateMatrixWorld(true);
    // the cable: from the boot, a fat droop down-right into the wall sleeve
    const A = V(0, -0.17, 0.05).applyMatrix4(this.plug.matrixWorld), A2 = V(0.02, -0.3, 0.17).applyMatrix4(this.plug.matrixWorld);
    const S = this.sleeve(), w = E.cableWob;
    const M1 = V(A.x + 0.2 + 0.07 * w, A.y - 0.36 + 0.05 * w, A.z + 0.2);
    const M2 = V(S.x + 0.05 - 0.05 * w, S.y + 0.12, S.z + 0.36);
    // (QA fix B16) the tube starts INSIDE the plug body (its open end hidden): no hollow hose mouth on the face
    const A0 = V(0, -0.05, -0.16).applyMatrix4(this.plug.matrixWorld);
    const pts = [A0, A, A2, M1, M2, V(S.x, S.y, S.z + 0.12), V(S.x, S.y, S.z - 0.25)];
    const g = new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts, false, "catmullrom", 0.4), 72, 0.088, 18, false);
    this.cable.geometry.dispose(); this.cable.geometry = g;
  }
}
