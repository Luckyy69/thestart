// OWNER: agent b (interior / props). THE VU METER head (shots 5 + 6), local to STAGE, centred on METER_C (METER_W x METER_H): a chunky
// rounded bezel (dark enamel + a chrome lip), the backlit cream face (meterFaceTex: green -> yellow -> red arc, ticks, NO words), the black
// needle on a pivot hidden behind the bottom bezel bar (meterAt().needle), a glass glint, and THE RED PEAK LAMP on top (a chrome cup + a
// red glass dome: dark maroon when off, blazing + a soft halo on meterAt().red; eased, never a strobe). The amp stack + the meter cabinet
// under it are the SETS' (sets_stage).
import * as THREE from "three";
import { STAGE, METER_C, METER_W, METER_H, MR_PAL } from "./story";
import { Batch, cylY, sph, tmat, glowSprite } from "./body_mat";
import { rbox } from "./body_kit";
import { meterFaceTex, VU } from "./body_mrtex";
import { NOINK } from "../bridge/ink";

export class Meter {
  group = new THREE.Group();
  private needle = new THREE.Group();
  private domeMat: THREE.MeshPhongMaterial;
  private halo: THREE.Sprite;
  private faceMat: THREE.MeshPhongMaterial;
  constructor() {
    const [cx, cy, cz] = METER_C;
    this.group.position.set(STAGE[0] + cx, STAGE[1] + cy, STAGE[2] + cz);
    const W = METER_W, H = METER_H, bw = 0.07, D = 0.07;
    const B = new Batch(0.18);
    // the bezel: four rounded bars (dark enamel) + a thin chrome lip inside
    B.add(rbox(W + 2 * bw, bw, D, 0.025).translate(0, H / 2 + bw / 2, 0), "#2a2430", "gloss");
    B.add(rbox(W + 2 * bw, bw + 0.03, D, 0.025).translate(0, -H / 2 - bw / 2 - 0.015, 0), "#2a2430", "gloss");
    B.add(rbox(bw, H + 0.02, D, 0.025).translate(-W / 2 - bw / 2, 0, 0), "#2a2430", "gloss");
    B.add(rbox(bw, H + 0.02, D, 0.025).translate(W / 2 + bw / 2, 0, 0), "#2a2430", "gloss");
    const lip = 0.012;
    B.add(rbox(W + 0.01, lip, 0.02, 0.005).translate(0, H / 2 - lip / 2 + 0.004, 0.012), "#e0e0e8", "chrome");
    B.add(rbox(W + 0.01, lip, 0.02, 0.005).translate(0, -H / 2 + lip / 2 - 0.004, 0.012), "#e0e0e8", "chrome");
    B.add(rbox(lip, H, 0.02, 0.005).translate(-W / 2 + lip / 2 - 0.004, 0, 0.012), "#e0e0e8", "chrome");
    B.add(rbox(lip, H, 0.02, 0.005).translate(W / 2 - lip / 2 + 0.004, 0, 0.012), "#e0e0e8", "chrome");
    // a back plate (closes the head) + the screws
    B.add(rbox(W + 2 * bw, H + 2 * bw, 0.03, 0.02).translate(0, -0.008, -D / 2 + 0.012), "#221c28", "paint");
    for (const [sx, sy] of [[-1, -1], [1, -1], [-1, 1], [1, 1]]) B.add(sph(0.014, sx * (W / 2 + bw / 2), sy * (H / 2 + bw / 2) - (sy < 0 ? 0.015 : 0), D / 2 + 0.002, 1, 1, 0.5, 10), "#d8d8e0", "chrome");
    // THE PEAK LAMP's chrome cup (on top of the bezel)
    const ly = H / 2 + bw + 0.012;
    B.add(cylY(0.07, 0.03, 0, ly, 0, 24, 0.06), "#d8d8e0", "chrome");
    B.build(this.group);
    // the backlit face (recessed)
    this.faceMat = tmat(meterFaceTex(), "paint", 0.42);
    const face = new THREE.Mesh(new THREE.PlaneGeometry(W, H), this.faceMat); face.position.z = -0.006; face.frustumCulled = false; face.receiveShadow = true;
    face.layers.set(NOINK); this.group.add(face);
    // the needle (pivot below the face, behind the bottom bezel bar; points straight up at 0)
    const NB = new Batch(0.1);
    const shape = new THREE.Shape(); const L = VU.needleL;
    shape.moveTo(-0.009, 0); shape.lineTo(-0.0035, L); shape.lineTo(0.0035, L); shape.lineTo(0.009, 0); shape.closePath();
    const ng = new THREE.ExtrudeGeometry(shape, { depth: 0.006, bevelEnabled: false }); NB.add(ng, MR_PAL.needle, "paint");
    NB.add(new THREE.CylinderGeometry(0.03, 0.03, 0.012, 20).rotateX(Math.PI / 2).translate(0, 0, 0.003), "#2a2430", "gloss");
    NB.add(sph(0.01, 0, 0, 0.012, 1, 1, 0.6, 10), "#e0e0e8", "chrome");
    for (const m of NB.build(this.needle)) m.castShadow = false;
    this.needle.position.set(0, VU.pivotY, 0.004); this.group.add(this.needle);
    // the glass glint (a soft diagonal streak, additive, NOINK)
    const gl = document.createElement("canvas"); gl.width = 256; gl.height = 168; const g = gl.getContext("2d")!;
    const gr = g.createLinearGradient(0, 0, 256, 168); gr.addColorStop(0.18, "rgba(255,255,255,0)"); gr.addColorStop(0.27, "rgba(255,255,255,0.22)"); gr.addColorStop(0.33, "rgba(255,255,255,0)");
    gr.addColorStop(0.38, "rgba(255,255,255,0)"); gr.addColorStop(0.42, "rgba(255,255,255,0.12)"); gr.addColorStop(0.46, "rgba(255,255,255,0)");
    g.fillStyle = gr; g.fillRect(0, 0, 256, 168);
    const gt = new THREE.CanvasTexture(gl); gt.colorSpace = THREE.SRGBColorSpace;
    const glint = new THREE.Mesh(new THREE.PlaneGeometry(W, H), new THREE.MeshBasicMaterial({ map: gt, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, toneMapped: false }));
    glint.position.z = 0.02; glint.layers.set(NOINK); glint.renderOrder = 5; glint.frustumCulled = false; this.group.add(glint);
    // THE PEAK LAMP dome (own material: its glow follows red)
    this.domeMat = new THREE.MeshPhongMaterial({ color: "#7a1a1e", emissive: new THREE.Color(0, 0, 0), specular: new THREE.Color(0.9, 0.9, 0.9), shininess: 90 });
    const dome = new THREE.Mesh(new THREE.SphereGeometry(0.06, 24, 12, 0, Math.PI * 2, 0, Math.PI / 2), this.domeMat);
    dome.position.set(0, ly + 0.012, 0); dome.castShadow = true; dome.frustumCulled = false; this.group.add(dome);
    this.halo = glowSprite("mr_peaklamp", "rgba(255,120,100,0.95)", "rgba(255,30,30,0.35)"); this.halo.position.set(0, ly + 0.04, 0.03); this.group.add(this.halo);
  }
  update(needle: number, red: number) {
    this.needle.rotation.z = -needle;
    const r = Math.max(0, Math.min(1, red));
    this.domeMat.color.set("#7a1a1e").lerp(new THREE.Color(MR_PAL.meterRed), r);
    this.domeMat.emissive.setRGB(1.0 * r, 0.12 * r, 0.1 * r);
    this.halo.visible = r > 0.01; this.halo.scale.setScalar(0.5 * r + 0.05);
    (this.halo.material as THREE.SpriteMaterial).opacity = r;
  }
}
