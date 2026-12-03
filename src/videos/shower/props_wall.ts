// OWNER: agent b (interior). THE SPEAKER WALL (local to STUDIO; shots 7, 8): a warm walnut shelving unit on the screen-right wall
// (SPKWALL_L centre, SPKWALL_W along z x SPKWALL_H, 1.5 cm off the wall) holding 12 GENERIC sound gadgets, 4 per shelf, no logos:
//   top    0 a vintage radio, 1 a retro TV, 2 a smart speaker (a light ring), 3 a gramophone (its horn to the room)
//   middle 4 a boombox, 5 a phone on a stand, 6 a tablet on a stand, 7 headphones on a stand
//   bottom 8 a car-radio face, 9 an earbuds case, 10 a transistor radio, 11 a hi-fi speaker cabinet
// Each one's grille / screen GLOWS on story wallK(id, t, i, GADGET_N) (row by row, top first, 600-638): a glowing "on" face fades
// in over its painted "off" face (never a pop). gadgetAt(i) = its glowing face centre (world, 2 cm in front of it): fx's echo
// ribbon runs into it.
import * as THREE from "three";
import { STUDIO, V3, SPKWALL_L, SPKWALL_W, SPKWALL_H, wallK, smooth } from "./story";
import { Batch, tmat, cylY, cylX, sph, rod3 } from "./body_mat";
import { rbox } from "./body_kit";
import { NOINK } from "../bridge/ink";
import { gadgetTex, GadgetKind } from "./props_art";
import { ctex } from "../bridge/paint";

export const GADGET_N = 12;
const XB = SPKWALL_L[0] + 0.025;            // the shelves' back panel face (local x)
const Z0 = SPKWALL_L[2] - SPKWALL_W / 2, Z1 = SPKWALL_L[2] + SPKWALL_W / 2;
const Y0 = SPKWALL_L[1] - SPKWALL_H / 2;
const SHELF = [Y0 + 0.1, Y0 + 0.72, Y0 + 1.34, Y0 + 1.96];   // shelf tops (bottom .. top board)
type Spec = { k: GadgetKind; w: number; h: number; d: number; row: number; lift?: number };
const SPECS: Spec[] = [
  { k: "radio", w: 0.42, h: 0.3, d: 0.2, row: 2 }, { k: "tv", w: 0.48, h: 0.4, d: 0.32, row: 2 }, { k: "smart", w: 0.19, h: 0.27, d: 0.19, row: 2 }, { k: "gramo", w: 0.34, h: 0.46, d: 0.3, row: 2 },
  { k: "boombox", w: 0.58, h: 0.3, d: 0.16, row: 1 }, { k: "phone", w: 0.14, h: 0.26, d: 0.02, row: 1, lift: 0.04 }, { k: "tablet", w: 0.38, h: 0.26, d: 0.02, row: 1, lift: 0.04 }, { k: "phones", w: 0.3, h: 0.36, d: 0.2, row: 1 },
  { k: "carradio", w: 0.42, h: 0.2, d: 0.16, row: 0, lift: 0.06 }, { k: "buds", w: 0.22, h: 0.17, d: 0.12, row: 0, lift: 0.08 }, { k: "transistor", w: 0.3, h: 0.21, d: 0.08, row: 0 }, { k: "cabinet", w: 0.32, h: 0.48, d: 0.3, row: 0 },
];
/** each gadget's centre z (local): 4 per row spread along the wall with equal gaps */
const ZC: number[] = (() => {
  const out: number[] = [];
  for (let r = 0; r < 3; r++) {
    const items = SPECS.map((s, i) => ({ s, i })).filter((o) => o.i >= r * 4 && o.i < r * 4 + 4);
    const tot = items.reduce((a, o) => a + o.s.w, 0), gap = (Z1 - Z0 - 0.12 - tot) / 3;
    let z = Z0 + 0.06;
    for (const o of items) { out[o.i] = z + o.s.w / 2; z += o.s.w + gap; }
  }
  return out;
})();
const baseY = (s: Spec) => SHELF[s.row] + (s.lift ?? 0);
/** the face centre of gadget i (local) */
const faceLocal = (i: number): V3 => {
  const s = SPECS[i], z = ZC[i], b = baseY(s);
  if (s.k === "smart") return [XB - s.d / 2 - 0.06, b + s.h * 0.6, z];
  if (s.k === "gramo") return [XB - 0.27, b + 0.36, z];
  if (s.k === "phones") return [XB - 0.12, b + s.h * 0.55, z];
  return [XB - s.d - 0.02, b + s.h / 2, z];
};
/** gadget i's glowing face centre (world, 2 cm in front of it, facing -x) */
export const gadgetAt = (i: number): V3 => { const p = faceLocal(((i % GADGET_N) + GADGET_N) % GADGET_N); return [STUDIO[0] + p[0], STUDIO[1] + p[1], STUDIO[2] + p[2]]; };

const softGlowTex = () => { const t = ctex("shp_softglow", 256, 256, (g) => { const gr = g.createRadialGradient(128, 128, 0, 128, 128, 128); gr.addColorStop(0, "rgba(190,250,255,0.95)"); gr.addColorStop(0.45, "rgba(110,225,255,0.5)"); gr.addColorStop(1, "rgba(90,210,255,0)"); g.fillStyle = gr; g.fillRect(0, 0, 256, 256); }); t.wrapS = t.wrapT = THREE.ClampToEdgeWrapping; return t; };
const warmGlowTex = () => { const t = ctex("shp_warmglow", 256, 256, (g) => { const gr = g.createRadialGradient(128, 128, 0, 128, 128, 128); gr.addColorStop(0, "rgba(255,240,190,0.95)"); gr.addColorStop(0.5, "rgba(255,190,90,0.5)"); gr.addColorStop(1, "rgba(255,160,60,0)"); g.fillStyle = gr; g.fillRect(0, 0, 256, 256); }); t.wrapS = t.wrapT = THREE.ClampToEdgeWrapping; return t; };

export class SpeakerWall {
  root = new THREE.Group();
  private ons: THREE.Material[][] = [];
  constructor() {
    const R = this.root, B = new Batch(0.3), wood = "#2a3142", woodDk = "#181c28";
    R.position.set(...STUDIO);
    // ---- the shelving unit ----
    const D = 0.38, xc = XB - D / 2;
    B.add(rbox(0.012, SPKWALL_H + 0.06, SPKWALL_W + 0.06, 0.004).translate(XB + 0.006, SPKWALL_L[1] + 0.03, SPKWALL_L[2]), woodDk, "paint");
    for (const y of SHELF) B.add(rbox(D, 0.03, SPKWALL_W, 0.008).translate(xc, y - 0.015, SPKWALL_L[2]), wood, "gloss");
    B.add(rbox(D, 0.03, SPKWALL_W, 0.008).translate(xc, Y0 + 2.0, SPKWALL_L[2]), wood, "gloss");
    for (const z of [Z0, Z1]) B.add(rbox(D, SPKWALL_H + 0.06, 0.035, 0.008).translate(xc, SPKWALL_L[1] + 0.03, z), wood, "gloss");
    // ---- the gadgets ----
    const soft = softGlowTex(), warm = warmGlowTex();
    SPECS.forEach((s, i) => {
      const z = ZC[i], b = baseY(s), ons: THREE.Material[] = [];
      const facePlane = (w: number, h: number, x: number, y: number, zz: number, tw: number, th: number) => {
        const off = new THREE.Mesh(new THREE.PlaneGeometry(w, h), tmat(gadgetTex(s.k, tw, th, false), "gloss", 0.3, { alphaTest: 0.05 }));
        off.position.set(x, y, zz); off.rotation.y = -Math.PI / 2; off.castShadow = false; R.add(off);
        const om = new THREE.MeshBasicMaterial({ map: gadgetTex(s.k, tw, th, true), transparent: true, opacity: 0, depthWrite: false, toneMapped: false, fog: false });
        const on = new THREE.Mesh(new THREE.PlaneGeometry(w, h), om); on.position.set(x - 0.0015, y, zz); on.rotation.y = -Math.PI / 2; on.layers.set(NOINK); on.renderOrder = 5; R.add(on); ons.push(om);
      };
      const glowCard = (tx: THREE.Texture, size: number, x: number, y: number, zz: number) => {
        const m = new THREE.MeshBasicMaterial({ map: tx, transparent: true, opacity: 0, depthWrite: false, toneMapped: false, fog: false, blending: THREE.AdditiveBlending });
        const p = new THREE.Mesh(new THREE.PlaneGeometry(size, size), m); p.position.set(x, y, zz); p.rotation.y = -Math.PI / 2; p.layers.set(NOINK); p.renderOrder = 6; R.add(p); ons.push(m);
      };
      const px = (w: number, h: number): [number, number] => (w >= h ? [512, Math.round((512 * h) / w)] : [Math.round((512 * w) / h), 512]);
      switch (s.k) {
        case "smart": {
          B.add(cylY(s.w / 2, s.h, XB - s.d / 2 - 0.02, b + s.h / 2, z, 32), "#5a5a6a", "matte");
          B.add(cylY(s.w / 2 - 0.004, 0.02, XB - s.d / 2 - 0.02, b + s.h + 0.008, z, 32), "#2a2834", "gloss");
          const rm = new THREE.MeshBasicMaterial({ color: new THREE.Color("#1a2a34"), toneMapped: false, fog: false });
          const ring = new THREE.Mesh(new THREE.TorusGeometry(s.w / 2 - 0.02, 0.008, 8, 40).rotateX(Math.PI / 2), rm); ring.position.set(XB - s.d / 2 - 0.02, b + s.h + 0.02, z); R.add(ring);
          (ring.userData as { lit?: boolean }).lit = true; ons.push(rm);
          glowCard(soft, 0.3, XB - s.d - 0.04, b + s.h * 0.6, z);
          break;
        }
        case "gramo": {
          B.add(rbox(0.3, 0.13, 0.3, 0.012).translate(XB - 0.17, b + 0.065, z), "#8a4a20", "gloss");
          B.add(cylY(0.12, 0.012, XB - 0.17, b + 0.136, z, 32), "#1a1820", "gloss");
          B.add(cylY(0.03, 0.014, XB - 0.17, b + 0.143, z, 16), "#e8453c", "gloss");
          // the horn: a brass lathe from the throat (by the back) opening to the room, up + out
          const prof: THREE.Vector2[] = [];
          for (let k = 0; k <= 16; k++) { const u = k / 16; prof.push(new THREE.Vector2(0.012 + 0.15 * Math.pow(u, 2.6), u * 0.3)); }
          const hg = new THREE.LatheGeometry(prof, 40), dir = new THREE.Vector3(-0.78, 0.55, 0.0).normalize();
          hg.applyQuaternion(new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 1, 0), dir)); hg.translate(XB - 0.06, b + 0.17, z);
          B.add(hg, "#e8b04a", "brass", THREE.DoubleSide);
          B.add(rod3([XB - 0.06, b + 0.14, z], [XB - 0.06, b + 0.18, z], 0.014, 10), "#e8b04a", "brass");
          const mouth = new THREE.Vector3(XB - 0.06, b + 0.17, z).addScaledVector(dir, 0.3);
          glowCard(warm, 0.36, mouth.x - 0.01, mouth.y, z);
          break;
        }
        case "phones": {
          const sx = XB - 0.12;
          B.add(cylY(0.07, 0.015, sx, b + 0.008, z, 24), "#2a2834", "gloss"); B.add(rod3([sx, b, z], [sx, b + s.h - 0.1, z], 0.008, 8), "#cfd4de", "chrome");
          B.add(new THREE.TorusGeometry(0.11, 0.014, 10, 32, Math.PI).rotateY(Math.PI / 2).translate(sx, b + s.h - 0.2, z), "#2a2834", "gloss");
          for (const sd of [-1, 1]) { B.add(cylX(0.06, 0.05, 0, 0, 0, 24).rotateY(Math.PI / 2).translate(sx, b + s.h - 0.2, z + sd * 0.11), "#e8453c", "gloss"); }
          // the outer cup faces glow (rings, facing +-z: the camera sees the +z one)
          for (const sd of [-1, 1]) {
            const m = new THREE.MeshBasicMaterial({ map: soft, transparent: true, opacity: 0, depthWrite: false, toneMapped: false, fog: false, blending: THREE.AdditiveBlending });
            const p = new THREE.Mesh(new THREE.CircleGeometry(0.09, 32), m); p.position.set(sx, b + s.h - 0.2, z + sd * 0.138); p.rotation.y = sd > 0 ? 0 : Math.PI; p.layers.set(NOINK); p.renderOrder = 6; R.add(p); ons.push(m);
          }
          glowCard(soft, 0.26, sx - 0.08, b + s.h - 0.2, z);
          break;
        }
        case "phone": case "tablet": {
          // a slab on a little easel stand, leaning back a touch
          const g = new THREE.Group(); g.position.set(XB - 0.1, b, z); g.rotation.z = -0.12; R.add(g);
          const Bs = new Batch(0.3);
          Bs.add(rbox(0.016, s.h, s.w, 0.01).translate(0, s.h / 2, 0), "#2a2834", "gloss");
          Bs.build(g);
          B.add(rbox(0.12, 0.02, s.w * 0.6, 0.006).translate(XB - 0.1, b - 0.03, z), "#3a3846", "gloss");
          B.add(rod3([XB - 0.04, b - 0.03, z], [XB - 0.1 + 0.03, b + s.h * 0.4, z], 0.006, 6), "#3a3846", "gloss");
          const [tw, th] = px(s.w, s.h);
          const off = new THREE.Mesh(new THREE.PlaneGeometry(s.w, s.h), tmat(gadgetTex(s.k, tw, th, false), "gloss", 0.3)); off.position.set(-0.009, s.h / 2, 0); off.rotation.y = -Math.PI / 2; off.castShadow = false; g.add(off);
          const om = new THREE.MeshBasicMaterial({ map: gadgetTex(s.k, tw, th, true), transparent: true, opacity: 0, depthWrite: false, toneMapped: false, fog: false });
          const on = new THREE.Mesh(new THREE.PlaneGeometry(s.w, s.h), om); on.position.set(-0.0105, s.h / 2, 0); on.rotation.y = -Math.PI / 2; on.layers.set(NOINK); on.renderOrder = 5; g.add(on); ons.push(om);
          break;
        }
        default: {
          const col: Partial<Record<GadgetKind, string>> = { radio: "#7a4218", tv: "#c84a2a", boombox: "#8a90a0", carradio: "#1e1c24", buds: "#e8e8f0", transistor: "#2a9a88", cabinet: "#2e2018" };
          if (s.k === "carradio") B.add(rbox(s.d + 0.04, s.h + 0.08, s.w + 0.08, 0.02).translate(XB - (s.d + 0.04) / 2, b + s.h / 2, z), "#3a3846", "gloss");   // a dash-like housing
          if (s.k === "buds") B.add(cylY(0.09, s.lift ?? 0.08, XB - 0.1, b - (s.lift ?? 0.08) / 2, z, 24), "#3a3846", "gloss");                        // a display pedestal
          if (s.k === "carradio") B.add(rbox(0.16, s.lift ?? 0.06, 0.2, 0.01).translate(XB - 0.1, b - (s.lift ?? 0.06) / 2, z), "#3a3846", "gloss");
          B.add(rbox(s.d, s.h, s.w, Math.min(0.03, s.h * 0.12)).translate(XB - s.d / 2 - 0.003, b + s.h / 2, z), col[s.k] ?? "#3a3846", "gloss");
          if (s.k === "boombox") B.add(new THREE.TorusGeometry(0.16, 0.014, 8, 28, Math.PI).rotateY(Math.PI / 2).translate(XB - s.d / 2, b + s.h, z), "#3a3846", "gloss");
          if (s.k === "tv") { B.add(rod3([XB - s.d / 2, b + s.h, z], [XB - s.d / 2 - 0.05, b + s.h + 0.17, z - 0.12], 0.005, 6), "#cfd4de", "chrome"); B.add(rod3([XB - s.d / 2, b + s.h, z], [XB - s.d / 2 - 0.04, b + s.h + 0.15, z + 0.14], 0.005, 6), "#cfd4de", "chrome"); B.add(sph(0.018, XB - s.d / 2, b + s.h + 0.005, z, 1, 0.6, 1, 12), "#2a2834", "gloss"); }
          if (s.k === "transistor") B.add(rod3([XB - s.d / 2, b + s.h, z + s.w * 0.35], [XB - s.d / 2 - 0.06, b + s.h + 0.24, z + s.w * 0.5], 0.004, 6), "#cfd4de", "chrome");
          const [tw, th] = px(s.w, s.h);
          facePlane(s.w - 0.006, s.h - 0.006, XB - s.d - 0.0045, b + s.h / 2, z, tw, th);
          break;
        }
      }
      this.ons.push(ons);
    });
    B.build(R);
    R.traverse((o) => { o.frustumCulled = false; });
  }
  update(id: number, t: number) {
    this.ons.forEach((ms, i) => {
      const k = smooth(wallK(id, t, i, GADGET_N));
      for (const m of ms) {
        if (m instanceof THREE.MeshBasicMaterial && !m.map) { m.color.set("#1a2a34").lerp(new THREE.Color("#8af0ff"), k); continue; }
        (m as THREE.MeshBasicMaterial).opacity = k * ((m as THREE.MeshBasicMaterial).blending === THREE.AdditiveBlending ? 0.75 : 1);
      }
    });
  }
}
