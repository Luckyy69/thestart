// OWNER: agent a (sets). THE STAGE (local to STAGE; shot 5 "dark" -> "stage" 771-792 -> "hush" 925-950; shot 6 "rock"), lit by its OWN rig
// (sets_kit imat): the centre SPOT (uSp, with BEAN's shadow in its pool: the world sun is pinned to the centre spot's direction, looks.ts),
// the two SIDE SPOTS (uSp2: soft, shadowless), the footlights, a dim blue work light (dark), the rock backlights (shot 6). Every lamp's
// strength follows stageAt.spot (the clunks 771 / 774 / 777, the hush) or the rock look, so light and its visible cause change together.
//   THE HOUSE (behind the cameras): a wine-carpet house floor at pitY, plum side walls, a dark ceiling: closed.
//   THE PROSCENIUM (z PZ): a plum wall round the opening (x +-PW, up to proscH) with a gilded frame, a red scalloped VALANCE with a gold
//     fringe across the top of the opening (hides the curtain's fly-out), the gold apron front (cream + red panels) down to the pit.
//   THE CURTAIN (z curtainZ, in front of BEAN): red velvet with deep folds + a gold fringe; DOWN at 769, RISES on stageAt.curtain (776-800)
//     with a little swing, into the fly loft behind the proscenium (out of every camera by 800); in shot 6 it is up.
//   THE STAGE: dark honey boards, black-velvet LEGS + borders in the wings, the painted NIGHT BACKDROP (a moon, stars, hills; no text) at the
//     back wall; THE FOOTLIGHT row (hooded lamps along edgeZ, a gap for the cricket).
//   THE TRUSS (y trussY, z trussZ): a black box truss on two chains from the house ceiling, three chunky SPOTLIGHT housings at spots (yoke,
//     barrel, barn doors) aimed at BEAN; their LENS FACES are self-lit discs that blaze on the clunks (+ lightfx halos + beams).
//   THE AMP STACK + METER CABINET (screen-right of BEAN): two plain grille-cloth cabinets with knobs (no brand) under the meter cabinet whose
//     front frames body's meter face at meter (meterW x meterH); cables to the floor.
//   THE MEME (6, "rock"): the rock backdrop (painted lightning bolts + a starburst), a back truss of PAR cans (magenta + cyan, self-lit
//     faces: the visible source of the rock beams), two little haze machines in the wings. The pit (crowdZ) is clear.
//   Watermark corner = the plum proscenium / the valance (calm).
import * as THREE from "three";
import { STAGE, stageAt, memeAt, SHOTS, Look, smooth } from "./story";
import { STAGED, worldSun, rigAt } from "./sets_layout";
import { Bat, TRS, V3, C3, lset, imat, setAperture, setLights, LDef, curtain as curtainGeo } from "./sets_kit";
import { NOINK } from "../bridge/ink";
import { tApronTex, tCarpetTex } from "./sets_ftex";
import * as MT from "./sets_mrtex";

const TAU = Math.PI * 2;
/** the proscenium wall plane, the opening half width, the house extents */
export const PZ = 1.2, PW = 3.7;
const HOUSE_HW = 6.2, HOUSE_Z = 11, HOUSE_Y = 7.2, BACK_TRUSS_Y = 4.05;
const { hw: HW, backZ: BZ, proscH: PH, edgeZ: EZ, pitY: PIT, curtainZ: CZ, trussY: TY, trussZ: TZ, spots: SP, meter: MC, meterW: MW, meterH: MH } = STAGED;
/** BEAN's chest: where every spot aims */
export const AIM = V3(0, 1.05, 0);
/** the spot lens faces (local): centre, aim direction (unit), lens radius; exported for StageFx */
export const SPOT_FACES = SP.map((p) => {
  const d = AIM.clone().sub(V3(p[0], p[1], p[2])).normalize();
  return { c: V3(p[0], p[1], p[2]).addScaledVector(d, 0.24), d, r: 0.13 };
});
/** the rock back truss PAR cans (local): face centre + aim (toward the house, up-ish) + colour key (0 magenta, 1 cyan) */
export const PARS = [-2.6, -1.55, -0.5, 0.5, 1.55, 2.6].map((x, i) => {
  const c = V3(x, BACK_TRUSS_Y - 0.22, BZ + 0.45), tgt = V3(x * 0.25 + (i % 2 ? 0.8 : -0.8), 0.2, 3.2);
  return { c, d: tgt.sub(c).normalize(), k: i % 2 };
});
/** the footlights (local bulb centres) */
export const FOOTS: THREE.Vector3[] = [];

type Rig = { au: C3; ad: C3; key: C3; side: C3; foot: C3; work: C3; back: C3; em: number };
const RIGS: Partial<Record<Look, Rig>> = {
  dark: { au: [0.1, 0.11, 0.24], ad: [0.05, 0.045, 0.09], key: [0, 0, 0], side: [0, 0, 0], foot: [0, 0, 0], work: [0.26, 0.28, 0.5], back: [0, 0, 0], em: 0 },
  stage: { au: [0.2, 0.2, 0.4], ad: [0.18, 0.12, 0.12], key: [2.8, 2.35, 1.75], side: [1.25, 1.0, 0.72], foot: [0.55, 0.36, 0.18], work: [0.08, 0.09, 0.16], back: [0.12, 0.12, 0.3], em: 1 },
  hush: { au: [0.12, 0.13, 0.28], ad: [0.07, 0.06, 0.1], key: [2.2, 2.25, 2.55], side: [1.25, 1.0, 0.72], foot: [0.12, 0.08, 0.05], work: [0.06, 0.07, 0.14], back: [0.08, 0.08, 0.22], em: 0.35 },
  rock: { au: [0.3, 0.16, 0.44], ad: [0.26, 0.1, 0.26], key: [3.4, 3.0, 2.5], side: [2.4, 0.7, 2.0], foot: [0.6, 0.3, 0.4], work: [0, 0, 0], back: [2.6, 0.9, 2.4], em: 1 },
};

export class StageShell {
  root = new THREE.Group();
  private S = lset();
  private curtainG = new THREE.Group();
  private lensM: THREE.ShaderMaterial[] = []; private footM: THREE.ShaderMaterial; private parM: THREE.ShaderMaterial[] = [];
  private night: THREE.Object3D; private rockG = new THREE.Group();
  constructor() {
    const g = new THREE.Group(); g.position.set(...STAGE); this.root.add(g);
    FOOTS.length = 0;
    const S = this.S, b = new Bat(), c = new Bat();
    const boards = imat(S, { map: MT.stageBoardsTex(), rep: [1 / 1.4, 1 / 1.4], spec: 24, specK: 0.25 });
    const velvet = imat(S, { map: MT.velvetTex("red", "#b8182a", "#5a0814", "#ff6a70"), rep: [1 / 0.5, 1], rim: 0.1 });
    const black = imat(S, { map: MT.velvetTex("blk", "#1e1a2e", "#0a0812", "#3a3450"), rep: [1 / 0.5, 1], rim: 0.06 });
    const plum = imat(S, { map: MT.velvetTex("plum", "#5a2a48", "#341428", "#7a4a68"), rep: [1 / 0.8, 1 / 0.8], rim: 0.04 });
    const gilt = imat(S, { map: MT.giltTex(), rep: [1 / 0.5, 1 / 0.5], spec: 40, specK: 0.8, rim: 0.15 });
    const gold = imat(S, { spec: 40, specK: 0.8, rim: 0.15 }), metal = imat(S, { spec: 50, specK: 0.7, rim: 0.12 }), plain = imat(S, { rim: 0.04 });
    const apron = imat(S, { map: tApronTex(), rep: [1 / 1.6, 1 / 1.0], rim: 0.03 });
    const carpet = imat(S, { map: tCarpetTex(), rep: [1, 1] });
    const grille = imat(S, { map: MT.grilleTex("amp2", "#5a5262", "#2a2532"), rep: [1 / 0.12, 1 / 0.12] });   // (QA-B fix 13) a visible woven cloth
    // ================================================== THE STAGE FLOOR, the wings + the back wall
    {
      const fl = new THREE.PlaneGeometry(2 * HW, EZ - BZ, 1, 1).rotateX(-Math.PI / 2).translate(0, 0, (EZ + BZ) / 2);
      const uv = fl.getAttribute("uv") as THREE.BufferAttribute, p = fl.getAttribute("position") as THREE.BufferAttribute;
      for (let i = 0; i < uv.count; i++) uv.setXY(i, p.getX(i), -p.getZ(i));
      b.add(fl, boards);
      // the side walls of the stage house + the fly loft (dark), the back wall behind the backdrop
      for (const s of [-1, 1]) b.box(black, s * HW, 0, BZ - 0.1, s * (HW + 0.1), HOUSE_Y, PZ, "#ffffff");
      b.box(black, -HW, 0, BZ - 0.2, HW, HOUSE_Y, BZ - 0.1, "#ffffff");
      b.box(black, -HW, HOUSE_Y - 0.1, BZ - 0.2, HW, HOUSE_Y, PZ, "#ffffff");
      // the masking LEGS (two pairs) + BORDERS (black velvet with folds)
      for (const z of [-0.4, -1.9]) for (const s of [-1, 1]) b.add(curtainGeo(s > 0 ? PW - 0.5 : -HW, s > 0 ? HW : -PW + 0.5, 0, PH + 0.6, z, 0.06, 7, z * 3 + s), black);
      for (const z of [-0.6, -2.1]) b.add(curtainGeo(-HW, HW, PH - 0.35, PH + 1.2, z, 0.05, 6, z * 5), black);
      // the NIGHT BACKDROP (calm) + the ROCK BACKDROP (shot 6)
      const dropW = 2 * PW + 0.6, dropH = PH + 0.4;
      const mkDrop = (tex: THREE.Texture) => { const m = new THREE.Mesh(new THREE.PlaneGeometry(dropW, dropH), imat(S, { map: tex, self: [0.18, 0.18, 0.22], rim: 0 })); m.position.set(0, dropH / 2, BZ + 0.05); m.receiveShadow = true; g.add(m); return m; };
      this.night = mkDrop(MT.nightDropTex());
      const rockDrop = mkDrop(MT.rockDropTex()); g.remove(rockDrop); rockDrop.position.z = BZ + 0.06; this.rockG.add(rockDrop);
      c.rod(metal, V3(-dropW / 2 - 0.1, dropH + 0.02, BZ + 0.08), V3(dropW / 2 + 0.1, dropH + 0.02, BZ + 0.08), 0.03, 8, "#2a2a32");
    }
    // ================================================== THE APRON (front edge, the apron face down to the pit) + the house
    {
      c.rbox(gold, 2 * PW + 0.4, 0.06, 0.1, 0.02, TRS(0, -0.03, EZ - 0.03), "#e8b84a", 2);   // the gold nosing
      const ap = new THREE.PlaneGeometry(2 * PW + 0.4, -PIT); const auv = ap.getAttribute("uv") as THREE.BufferAttribute, ap0 = ap.getAttribute("position") as THREE.BufferAttribute;
      for (let i = 0; i < auv.count; i++) auv.setXY(i, ap0.getX(i), ap0.getY(i) + 0.5);
      b.add(ap, apron, TRS(0, PIT / 2 - 0.06, EZ + 0.01));
      for (const s of [-1, 1]) b.box(plum, s * (PW + 0.2), PIT, EZ - 0.2, s * HOUSE_HW, 0, EZ + 0.02, "#ffffff");
      // the house floor (wine carpet), side walls, ceiling, back wall
      const hf = new THREE.PlaneGeometry(2 * HOUSE_HW, HOUSE_Z - EZ, 1, 1).rotateX(-Math.PI / 2).translate(0, PIT, (HOUSE_Z + EZ) / 2);
      const huv = hf.getAttribute("uv") as THREE.BufferAttribute, hp = hf.getAttribute("position") as THREE.BufferAttribute;
      for (let i = 0; i < huv.count; i++) huv.setXY(i, hp.getX(i), -hp.getZ(i));
      b.add(hf, carpet);
      for (const s of [-1, 1]) b.box(plum, s * HOUSE_HW, PIT, PZ, s * (HOUSE_HW + 0.1), HOUSE_Y, HOUSE_Z, "#ffffff");
      b.box(plum, -HOUSE_HW, HOUSE_Y, PZ, HOUSE_HW, HOUSE_Y + 0.1, HOUSE_Z, "#3a1a2e");
      b.box(plum, -HOUSE_HW, PIT, HOUSE_Z, HOUSE_HW, HOUSE_Y, HOUSE_Z + 0.1, "#ffffff");
      // a pit rail far back (behind the crowd + the C6 camera)
      c.rod(gold, V3(-HOUSE_HW, PIT + 0.9, 4.4), V3(HOUSE_HW, PIT + 0.9, 4.4), 0.03, 8, "#e8b84a");
    }
    // ================================================== THE PROSCENIUM (plum wall, gilded frame, the valance)
    {
      const pts = [V3(-HOUSE_HW, PIT, 0), V3(HOUSE_HW, PIT, 0)];
      void pts;
      // the wall: left / right piers + the header above the opening (z PZ, facing +z)
      for (const s of [-1, 1]) b.box(plum, s * PW, 0, PZ, s * HOUSE_HW, HOUSE_Y, PZ + 0.25, "#ffffff");
      b.box(plum, -PW, PH, PZ, PW, HOUSE_Y, PZ + 0.25, "#ffffff");
      // the gilded frame round the opening (a fat moulding) + corner rosettes
      const fz = PZ + 0.27;
      c.box(gilt, -PW - 0.22, 0, fz - 0.06, -PW, PH + 0.22, fz + 0.04, "#ffffff");
      c.box(gilt, PW, 0, fz - 0.06, PW + 0.22, PH + 0.22, fz + 0.04, "#ffffff");
      c.box(gilt, -PW - 0.22, PH, fz - 0.06, PW + 0.22, PH + 0.22, fz + 0.04, "#ffffff");
      for (const s of [-1, 1]) { c.cyl(gold, 0.16, 0.16, 0.08, 20, TRS(s * (PW + 0.11), PH + 0.11, fz + 0.06, 0, Math.PI / 2), "#f0c860"); }
      c.cyl(gold, 0.3, 0.3, 0.08, 28, TRS(0, PH + 0.34, fz + 0.04, 0, Math.PI / 2), "#f0c860");
      c.torus(gold, 0.3, 0.04, TRS(0, PH + 0.34, fz + 0.09), "#d8a03a", TAU, 8);
      // (QA-B C22) the medallion's emblem: a raised red-lacquer STAR (no words), so it reads as theatre dressing, not a blank placeholder
      {
        const st = new THREE.Shape();
        for (let k = 0; k <= 10; k++) { const a = Math.PI / 2 + (k * Math.PI) / 5, r = k % 2 ? 0.085 : 0.2, px = Math.cos(a) * r, py = Math.sin(a) * r; if (k === 0) st.moveTo(px, py); else st.lineTo(px, py); }
        c.add(new THREE.ExtrudeGeometry(st, { depth: 0.03, bevelEnabled: false }), gilt, TRS(0, PH + 0.34, fz + 0.08), "#c8202a");
      }
      // the VALANCE: a red scalloped pelmet across the top of the opening, a gold fringe
      b.add(curtainGeo(-PW, PW, PH - 0.55, PH, PZ - 0.05, 0.07, 6, 2.2), velvet);
      for (let x = -PW + 0.3; x < PW; x += 0.6) c.sph(velvet, TRS(x, PH - 0.55, PZ - 0.02, 0, 0, 0, [0.3, 0.08, 0.06]), 12, "#c8202a");
      c.rod(gold, V3(-PW, PH - 0.6, PZ - 0.0), V3(PW, PH - 0.6, PZ - 0.0), 0.025, 8, "#e8b84a");
      for (let x = -PW + 0.05; x < PW; x += 0.08) c.cyl(gold, 0.012, 0.018, 0.08, 6, TRS(x, PH - 0.66, PZ), "#e8b84a");
      // tied-back drape swags at the sides of the opening (never into the opening)
      for (const s of [-1, 1]) {
        b.add(curtainGeo(s > 0 ? PW - 0.42 : -PW, s > 0 ? PW : -PW + 0.42, 0, PH - 0.4, PZ - 0.12, 0.05, 9, s * 4), velvet);
        c.torus(gold, 0.1, 0.025, TRS(s * (PW - 0.2), 1.1, PZ - 0.06, 0, 0, Math.PI / 2), "#e8b84a", TAU, 8);
      }
    }
    // ================================================== THE CURTAIN (rises)
    {
      const cg = new Bat();
      cg.add(curtainGeo(-PW + 0.05, PW - 0.05, 0.02, PH + 0.15, 0, 0.09, 6.5, 1.3), velvet);
      cg.rod(gold, V3(-PW + 0.05, 0.05, 0.06), V3(PW - 0.05, 0.05, 0.06), 0.03, 8, "#e8b84a");
      for (let x = -PW + 0.12; x < PW - 0.08; x += 0.09) cg.cyl(gold, 0.012, 0.02, 0.09, 6, TRS(x, 0.0, 0.07), "#e8b84a");
      cg.rod(metal, V3(-PW - 0.2, PH + 0.18, 0), V3(PW + 0.2, PH + 0.18, 0), 0.035, 8, "#2a2a32");
      cg.build(this.curtainG, true);
      this.curtainG.position.set(0, 0, CZ); g.add(this.curtainG);
    }
    // ================================================== THE FOOTLIGHTS (hooded lamps along the edge; a gap round the cricket)
    {
      this.footM = imat(S, { em: [2.6, 1.9, 1.0], col: "#000000" });
      for (let x = -3.25; x <= 3.3; x += 0.5) {
        if (Math.abs(x - STAGED.cricket[0]) < 0.12) continue;
        const z = EZ - 0.1;
        c.add(new THREE.CylinderGeometry(0.075, 0.075, 0.16, 14, 1, false, 0, Math.PI), metal, TRS(x, 0.0, z, 0, 0, Math.PI / 2).multiply(TRS(0, 0, 0, Math.PI)), "#2a2630");
        c.sph(this.footM, TRS(x, 0.04, z - 0.03, 0, 0, 0, [0.04, 0.03, 0.03]), 10, "#ffffff");
        FOOTS.push(V3(x, 0.05, z - 0.03));
      }
      c.box(metal, -3.4, 0, EZ - 0.2, 3.4, 0.03, EZ - 0.02, "#2a2630");
    }
    // ================================================== THE TRUSS + the chains + the three SPOTLIGHTS
    {
      const L = 2 * PW - 0.2, h = 0.16;
      for (const dy of [-h / 2, h / 2]) for (const dz of [-h / 2, h / 2]) c.rod(metal, V3(-L / 2, TY + dy, TZ + dz), V3(L / 2, TY + dy, TZ + dz), 0.018, 8, "#2a2a32");
      for (let x = -L / 2; x <= L / 2 + 1e-3; x += 0.2) {
        c.rod(metal, V3(x, TY - h / 2, TZ - h / 2), V3(x + 0.2, TY + h / 2, TZ - h / 2), 0.008, 5, "#3a3a44");
        c.rod(metal, V3(x, TY - h / 2, TZ + h / 2), V3(x + 0.2, TY + h / 2, TZ + h / 2), 0.008, 5, "#3a3a44");
        c.rod(metal, V3(x, TY - h / 2, TZ - h / 2), V3(x, TY - h / 2, TZ + h / 2), 0.008, 5, "#3a3a44");
      }
      for (const s of [-1, 1]) {
        const x = s * (L / 2 - 0.4);
        for (let k = 0; k < 14; k++) { const y = TY + h / 2 + 0.06 + k * 0.1; c.torus(metal, 0.035, 0.01, TRS(x, y, TZ, k % 2 ? Math.PI / 2 : 0), "#5a5a66", TAU, 5); }
        c.rod(metal, V3(x, TY + h / 2 + 1.45, TZ), V3(x, HOUSE_Y, TZ), 0.012, 6, "#3a3a44");
      }
      SP.forEach((p, i) => {
        const F = SPOT_FACES[i], P = V3(p[0], p[1], p[2]), d = F.d;
        // the clamp + the yoke (from the truss down to the barrel's pivot)
        c.box(metal, P.x - 0.04, TY - h / 2 - 0.08, TZ - 0.04, P.x + 0.04, TY - h / 2, TZ + 0.04, "#1e1e26");
        c.rod(metal, V3(P.x, TY - h / 2 - 0.06, TZ), P.clone().add(V3(0, 0.02, 0)), 0.018, 8, "#1e1e26");
        const side = V3(0, 0, 0).crossVectors(d, V3(0, 1, 0)).normalize();
        for (const s of [-1, 1]) c.rod(metal, P.clone().addScaledVector(side, s * 0.2).add(V3(0, 0.02, 0)), P.clone().addScaledVector(side, s * 0.2).add(V3(0, -0.12, 0)), 0.014, 6, "#1e1e26");
        c.rod(metal, P.clone().addScaledVector(side, -0.2).add(V3(0, 0.02, 0)), P.clone().addScaledVector(side, 0.2).add(V3(0, 0.02, 0)), 0.014, 6, "#1e1e26");
        // the barrel (along d), the lens ring, the barn doors
        const q = new THREE.Quaternion().setFromUnitVectors(V3(0, 1, 0), d), at = (k: number) => P.clone().addScaledVector(d, k);
        c.add(new THREE.CylinderGeometry(0.15, 0.13, 0.42, 20), metal, new THREE.Matrix4().compose(at(-0.0), q, V3(1, 1, 1)), "#2a2a34");
        c.add(new THREE.CylinderGeometry(0.11, 0.15, 0.1, 20), metal, new THREE.Matrix4().compose(at(-0.25), q, V3(1, 1, 1)), "#1e1e26");
        c.add(new THREE.TorusGeometry(0.15, 0.022, 8, 24), metal, new THREE.Matrix4().compose(at(0.215), new THREE.Quaternion().setFromUnitVectors(V3(0, 0, 1), d), V3(1, 1, 1)), "#3a3a46");
        const up = V3(0, 0, 0).crossVectors(side, d).normalize();
        for (const [ax, sg] of [[side, 1], [side, -1], [up, 1], [up, -1]] as [THREE.Vector3, number][]) {
          const hinge = at(0.23).addScaledVector(ax, sg * 0.15), tip = hinge.clone().addScaledVector(ax, sg * 0.1).addScaledVector(d, 0.12);
          const other = V3(0, 0, 0).crossVectors(ax, d).normalize();
          const m = new THREE.Matrix4().makeBasis(other, tip.clone().sub(hinge).normalize(), V3(0, 0, 0).crossVectors(other, tip.clone().sub(hinge).normalize())).setPosition(hinge.clone().lerp(tip, 0.5));
          c.add(new THREE.BoxGeometry(0.26, hinge.distanceTo(tip), 0.008), metal, m, "#1a1a22");
        }
        // the LENS FACE (self-lit: blazes on the clunk)
        const lm = imat(S, { em: [0, 0, 0], col: "#000000" }); this.lensM.push(lm);
        const disc = new THREE.Mesh(new THREE.CircleGeometry(F.r, 32), lm);
        disc.position.copy(F.c.clone().addScaledVector(d, 0.006)); disc.quaternion.setFromUnitVectors(V3(0, 0, 1), d); g.add(disc);
      });
    }
    // ================================================== THE AMP STACK + THE METER CABINET (screen-right of BEAN)
    {
      const x = MC[0], zf = MC[2] - 0.02, w = MW + 0.24, d = 0.5;
      const cab = (y0: number, y1: number) => {
        c.rbox(plain, w, y1 - y0, d, 0.03, TRS(x, (y0 + y1) / 2, zf - d / 2), "#1e1a22", 2);
        c.plane(grille, w - 0.1, y1 - y0 - 0.1, TRS(x, (y0 + y1) / 2, zf + 0.002), "#ffffff");
        for (const s of [-1, 1]) for (const t of [-1, 1]) c.sph(metal, TRS(x + s * (w / 2 - 0.03), (y0 + y1) / 2 + t * ((y1 - y0) / 2 - 0.03), zf + 0.005, 0, 0, 0, 0.02), 8, "#c8ccd4");
        // (QA-B fix 13) cream piping round the grille + chunky silver corner caps: it reads as a real amp cab, not a black box
        const pw = 0.018, gx0 = x - (w - 0.1) / 2, gx1 = x + (w - 0.1) / 2, gy0 = y0 + 0.05, gy1 = y1 - 0.05;
        c.box(plain, gx0 - pw, gy0 - pw, zf, gx1 + pw, gy0, zf + 0.012, "#e8dcc0"); c.box(plain, gx0 - pw, gy1, zf, gx1 + pw, gy1 + pw, zf + 0.012, "#e8dcc0");
        c.box(plain, gx0 - pw, gy0, zf, gx0, gy1, zf + 0.012, "#e8dcc0"); c.box(plain, gx1, gy0, zf, gx1 + pw, gy1, zf + 0.012, "#e8dcc0");
        for (const s of [-1, 1]) for (const t of [-1, 1]) c.box(metal, x + s * (w / 2) - (s > 0 ? 0.07 : 0), (t > 0 ? y1 - 0.07 : y0), zf - 0.01, x + s * (w / 2) + (s > 0 ? 0 : 0.07), (t > 0 ? y1 : y0 + 0.07), zf + 0.016, "#d8dce4");
      };
      cab(0.06, 0.66); cab(0.66, 1.18);
      for (const s of [-1, 1]) c.box(metal, x + s * (w / 2 - 0.12) - 0.05, 0, zf - d + 0.05, x + s * (w / 2 - 0.12) + 0.05, 0.06, zf - 0.05, "#141218");
      // the meter cabinet: a cream-trimmed box whose front frames the meter face (body's, at MC)
      const y0 = MC[1] - MH / 2 - 0.08, y1 = MC[1] + MH / 2 + 0.16;
      c.rbox(plain, MW + 0.16, y1 - y0, 0.36, 0.05, TRS(x, (y0 + y1) / 2, MC[2] - 0.02 - 0.18), "#2a2430", 3);
      c.box(gold, x - MW / 2 - 0.06, y0 + 0.02, MC[2] - 0.02, x + MW / 2 + 0.06, y0 + 0.05, MC[2] + 0.01, "#e8b84a");
      // knobs along the top cabinet's top edge
      for (let k = 0; k < 6; k++) c.cyl(metal, 0.028, 0.028, 0.03, 14, TRS(x - 0.42 + k * 0.17, 1.12, zf + 0.02, 0, Math.PI / 2), "#e8e4dc");
      // cables snaking off to the wing
      c.tube(plain, [V3(x + 0.3, 0.9, zf - d), V3(x + 0.5, 0.2, zf - d - 0.1), V3(x + 0.9, 0.02, zf - 0.6), V3(x + 2.0, 0.02, -1.2), V3(3.4, 0.02, -1.0)], 0.018, 40, "#141218", 6);
    }
    // ================================================== THE MEME dressing (shot 6): the back truss of PAR cans, haze machines
    {
      const rc = new Bat();
      rc.rod(metal, V3(-3.2, BACK_TRUSS_Y, BZ + 0.45), V3(3.2, BACK_TRUSS_Y, BZ + 0.45), 0.04, 8, "#2a2a32");
      PARS.forEach((P) => {
        const q = new THREE.Quaternion().setFromUnitVectors(V3(0, 1, 0), P.d);
        rc.add(new THREE.CylinderGeometry(0.11, 0.09, 0.26, 16), metal, new THREE.Matrix4().compose(P.c.clone().addScaledVector(P.d, -0.13), q, V3(1, 1, 1)), "#1e1e26");
        rc.rod(metal, V3(P.c.x, BACK_TRUSS_Y, P.c.z), P.c.clone().addScaledVector(P.d, -0.13), 0.012, 6, "#1e1e26");
        const pm = imat(S, { em: [0, 0, 0], col: "#000000" }); this.parM.push(pm);
        const disc = new THREE.Mesh(new THREE.CircleGeometry(0.1, 24), pm); disc.position.copy(P.c.clone().addScaledVector(P.d, 0.005)); disc.quaternion.setFromUnitVectors(V3(0, 0, 1), P.d); this.rockG.add(disc);
      });
      for (const s of [-1, 1]) { rc.rbox(plain, 0.4, 0.22, 0.3, 0.03, TRS(s * 3.2, 0.11, -1.2), "#2a2430", 2); rc.cyl(metal, 0.04, 0.05, 0.1, 12, TRS(s * 3.0, 0.2, -1.2, 0, 0, s * 1.2), "#5a5a66"); }
      rc.build(this.rockG, true);
      g.add(this.rockG);
    }
    b.build(g, false); c.build(g, true);
    this.root.traverse((o) => { o.frustumCulled = false; });
  }
  update(id: number, t: number, f: number) {
    const S = this.S, st = stageAt(id, t), me = memeAt(id, t), rock = SHOTS[id - 1].look === "rock";
    const rg = rigAt(RIGS, id, f);
    // the spot colours do NOT ramp with the look: each pool snaps on WITH its lamp face (stageAt.spot clunks), then the hush cools the key
    const hushK = id === 5 ? smooth((f - 925) / 25) : 0, R5 = RIGS.stage!, RH = RIGS.hush!, RR = RIGS.rock!;
    const keyC: C3 = rock ? RR.key : [0, 1, 2].map((i) => R5.key[i] + (RH.key[i] - R5.key[i]) * hushK) as C3;
    const sideC: C3 = rock ? RR.side : R5.side;
    const W = (x: number, y: number, z: number) => V3(STAGE[0] + x, STAGE[1] + y, STAGE[2] + z);
    // the curtain: down -> rises 776-800 (glide) with a small forward swing of the hem; up in shot 6
    const up = id === 5 ? st.curtain : 1, sw = id === 5 ? Math.sin(up * Math.PI) * 0.06 : 0;
    this.curtainG.position.y = (PH + 0.75) * up; this.curtainG.rotation.x = -sw;
    this.curtainG.visible = up < 0.999;
    this.night.visible = !rock; this.rockG.visible = rock;
    // the lamps: spot values (shot 5: the clunks + the hush; shot 6: all on)
    const sp: [number, number, number] = id === 5 ? st.spot : [1, 1, 1];
    const pyro = rock ? me.pyro : 0;
    SPOT_FACES.forEach((_, i) => {
      const k = Math.max(0, sp[i]), hot = rock ? [1.0, 0.95, 0.9] : i === 1 ? [1.0 - 0.05 * hushK, 0.9 + 0.07 * hushK, 0.7 + 0.35 * hushK] : [1.0, 0.9, 0.7];
      (this.lensM[i].uniforms.uEm.value as THREE.Vector3).set(4.5 * k * hot[0], 4.5 * k * hot[1], 4.5 * k * hot[2]);
    });
    (this.footM.uniforms.uEm.value as THREE.Vector3).set(2.6 * rg.em, 1.9 * rg.em, 1.0 * rg.em);
    this.parM.forEach((m, i) => { const col = PARS[i].k ? [0.6, 2.6, 3.2] : [3.4, 0.7, 2.6], k = rock ? 1 + 0.6 * pyro : 0; (m.uniforms.uEm.value as THREE.Vector3).set(col[0] * k, col[1] * k, col[2] * k); });
    // ---- the rig ----
    S.u.uOpen.value = 0; S.u.uTT.value = t; S.u.uFogCap.value = 0.15; S.u.uDK.value = 0; S.u.uMapK.value = 0;
    (S.u.uO.value as THREE.Vector3).set(...STAGE);
    (S.u.uBA0.value as THREE.Vector3).set(-HW, 0, BZ); (S.u.uBA1.value as THREE.Vector3).set(HW, HOUSE_Y, PZ);
    (S.u.uBB0.value as THREE.Vector3).set(0, 0, 0); (S.u.uBB1.value as THREE.Vector3).set(0, 0, 0);
    (S.u.uBand.value as THREE.Vector4).set(0, 1, 0, 0);
    S.u.uAO.value = 0.6;
    (S.u.uLf.value as THREE.Vector3[]).forEach((L) => L.set(0, 0, 0));
    (S.u.uSD.value as THREE.Vector3).copy(worldSun(id)); (S.u.uSC.value as THREE.Vector3).set(0, 0, 0);
    setAperture(S, 0, null); setAperture(S, 1, null);
    // the centre spot (with BEAN's shadow: the world sun follows it)
    const F1 = SPOT_FACES[1], k1 = Math.max(0, sp[1]);
    (S.u.uSpP.value as THREE.Vector4).set(STAGE[0] + F1.c.x, F1.c.y, F1.c.z, Math.cos(0.2));
    (S.u.uSpD.value as THREE.Vector3).copy(F1.d);
    // while the curtain is down the pools land on red velvet: hold them softer, and no BEAN shadow through the cloth
    const onCloth = 0.48 + 0.52 * smooth((up - 0.35) / 0.5), kk = k1 * (1 + 0.3 * pyro) * onCloth;
    (S.u.uSpC.value as THREE.Vector3).set(keyC[0] * kk, keyC[1] * kk, keyC[2] * kk);
    S.u.uSpSh.value = 0.85 * smooth((up - 0.55) / 0.4);
    // the side spots (soft, no shadow)
    const P2 = S.u.uSp2P.value as THREE.Vector4[], D2 = S.u.uSp2D.value as THREE.Vector3[], C2 = S.u.uSp2C.value as THREE.Vector3[];
    [0, 2].forEach((si, j) => {
      const F = SPOT_FACES[si], k = Math.max(0, sp[si]);
      P2[j].set(STAGE[0] + F.c.x, F.c.y, F.c.z, Math.cos(0.26)); D2[j].copy(F.d);
      const col = rock ? (j ? [0.5, 2.0, 2.6] : [2.6, 0.6, 2.0]) : sideC;
      const kc = k * (0.45 + 0.55 * smooth((up - 0.35) / 0.5));
      C2[j].set(col[0] * kc, col[1] * kc, col[2] * kc);
    });
    const L: LDef[] = [
      { p: W(0, 3.2, 3.4), c: rg.work, r: 7 },                                          // the dim blue work / house light
      { p: W(-1.6, 0.35, EZ - 0.25), c: rg.foot, r: 1.3 },                              // the footlights' warm glow on the boards + the curtain hem
      { p: W(0, 0.35, EZ - 0.25), c: rg.foot, r: 1.3 },
      { p: W(1.6, 0.35, EZ - 0.25), c: rg.foot, r: 1.3 },
      { p: W(-2.4, 2.4, BZ + 0.8), c: rg.back, r: 3.2 },                                // the backlights / the backdrop wash
      { p: W(2.4, 2.4, BZ + 0.8), c: rock ? [0.8, 2.2, 2.8] : rg.back, r: 3.2 },
      { p: W(MC[0], MC[1] + MH / 2 + 0.1, MC[2] + 0.3), c: [1.4 * st.red, 0.12 * st.red, 0.1 * st.red], r: 0.9 },   // the meter's red peak lamp
      { p: W(0, 0.6, 1.0), c: [pyro * 2.2, pyro * 1.6, pyro * 1.0], r: 3.0 },          // the pyro flash (6)
    ];
    setLights(S, L, rg.au, rg.ad);
  }
}
