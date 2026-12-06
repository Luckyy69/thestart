// OWNER: agent b (interior). THE BEDROOM's gag machines (roots LOCAL to BED; body.ts adds them to the bed group).
//   ScaleRig   a GENERIC chunky cartoon bathroom scale (cream rounded platform on rubber feet, a grippy mat top with two footprint
//              outlines) + a low chrome arm to a slim chrome COLUMN at its screen-right side, topped by THE DISPLAY HEAD: a cream
//              rounded housing whose LCD face (DISPLAY_W x DISPLAY_H, 6 mm proud of the housing) shows scaleAt.text in big amber
//              7-segment digits (~0.2 m tall). The LCD is ONE Dyn canvas redrawn only when (text, lit, land) change; a soft warm
//              landing glow (additive sprite, NOINK) on scaleAt.land. No brand.
//   Jar        THE JAR (shots 4-6 only): a big lathe-turned glass jar (glassMat, NOINK) with an opaque threaded lip ring + base ring
//              (inked), the WATER (clear blue, a bright meniscus disc, a gentle wobble) on jarLevelY, a red dashed FULL line round the
//              glass at the "0.5 kg" mark + a cardboard TAG "0.5 kg" (its pointed end ON the line, tied to the neck), a little wooden
//              LADDER leaning on its screen-left side (the droplets climb it: CONGA_PATH), three little droplet faces bobbing in the
//              water as it fills.
import * as THREE from "three";
import { SCALE_L, SCALE_TOP, DISPLAY_L, DISPLAY_W, DISPLAY_H, JAR_L, JAR_R, JAR_H, WT_PAL } from "./story";
import { Batch, tmat, cylY, cylX, sph, rod3, glassMesh, glowSprite } from "./body_mat";
import { rbox, TAU } from "./body_kit";
import { Dyn } from "./props_tex";
import { drawLcd, LCD_W, LCD_H, scaleMatTex, jarTagTex, jarLineTex, JAR_TAG, INK } from "./body_art";
import { ctex } from "../bridge/paint";
import { NOINK } from "../bridge/ink";

const fin = (g: THREE.Object3D) => g.traverse((o) => { o.frustumCulled = false; });
export const plane = (w: number, h: number, map: THREE.Texture, glow = 0.3, k: "matte" | "gloss" | "paint" = "matte", alphaTest = 0, side: THREE.Side = THREE.FrontSide) => {
  const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), tmat(map, k, glow, { alphaTest, side })); m.frustumCulled = false; m.receiveShadow = true; return m;
};

// ===================================================================== THE SCALE + THE DISPLAY
export class ScaleRig {
  root = new THREE.Group();
  private lcd = new Dyn(LCD_W, LCD_H); private glow: THREE.Sprite;
  constructor() {
    const R = this.root, B = new Batch(0.3), [sx, , sz] = SCALE_L, [dx, dy, dz] = DISPLAY_L;
    const PW = 0.54, PD = 0.46, FT = 0.014;
    // the platform: a chunky rounded cream slab on four rubber feet, a darker skirt band, a cute front "smile" bumper
    B.add(rbox(PW, SCALE_TOP - FT, PD, 0.03, 4).translate(sx, FT + (SCALE_TOP - FT) / 2, sz), WT_PAL.scale, "gloss");
    B.add(rbox(PW + 0.012, 0.016, PD + 0.012, 0.008).translate(sx, FT + 0.012, sz), WT_PAL.scaleDk, "paint");
    for (const [ox, oz] of [[-1, -1], [1, -1], [-1, 1], [1, 1]]) B.add(cylY(0.03, FT, sx + ox * (PW / 2 - 0.06), FT / 2, sz + oz * (PD / 2 - 0.06), 14), "#3a3440", "rubber");
    // the low chrome arm from the platform's screen-right side to the column foot, the foot disc, the column
    const cz = dz - 0.07, colTop = dy - DISPLAY_H / 2 - 0.03;
    B.add(rbox(dx - (sx + PW / 2) + 0.06, 0.028, 0.06, 0.012).translate((dx + sx + PW / 2) / 2, 0.026, cz), "#d8dce4", "chrome");
    B.add(cylY(0.07, 0.022, dx, 0.011, cz, 24), "#c8ccd8", "chrome");
    B.add(cylY(0.024, colTop - 0.02, dx, 0.02 + (colTop - 0.02) / 2, cz, 16), "#e0e4ec", "chrome");
    B.add(cylY(0.04, 0.05, dx, colTop - 0.005, cz, 18, 0.03), "#c8ccd8", "chrome");
    // THE DISPLAY HEAD: a cream rounded housing (its front 6 mm behind the LCD), a chrome trim, two little round buttons, a back cover
    const HW = DISPLAY_W + 0.08, HH = DISPLAY_H + 0.09, HD = 0.08, hz = dz - 0.006 - HD / 2;
    B.add(rbox(HW, HH, HD, 0.035, 4).translate(dx, dy, hz), WT_PAL.scale, "gloss");
    B.add(rbox(HW - 0.03, 0.022, 0.012, 0.006).translate(dx, dy - HH / 2 + 0.006, dz - 0.004), "#ff8a5a", "gloss");
    for (const k of [-1, 1]) B.add(cylY(0.016, 0.01, dx + k * 0.06, dy - HH / 2 - 0.003, dz - 0.03, 12), k < 0 ? "#7ad0ff" : "#ffd84a", "gloss");
    B.add(rbox(HW - 0.06, HH - 0.06, 0.02, 0.01).translate(dx, dy, hz - HD / 2 - 0.005), WT_PAL.scaleDk, "paint");
    B.build(R);
    // the rubber mat top (grippy ribs + footprints), 4 mm above the platform
    const mat = plane(PW - 0.1, PD - 0.1, scaleMatTex(), 0.22, "matte"); mat.rotation.x = -Math.PI / 2; mat.position.set(sx, SCALE_TOP + 0.006, sz); R.add(mat);
    // THE LCD (self-lit: MeshBasic; it reads in every look)
    const lcd = new THREE.Mesh(new THREE.PlaneGeometry(DISPLAY_W, DISPLAY_H), new THREE.MeshBasicMaterial({ map: this.lcd.tex, toneMapped: false }));
    lcd.position.set(dx, dy, dz); R.add(lcd);
    this.glow = glowSprite("wtb_lcdglow", "rgba(255,214,140,0.7)", "rgba(255,170,60,0.22)");
    this.glow.position.set(dx, dy, dz + 0.02); this.glow.scale.set(0.95, 0.62, 1); R.add(this.glow);
    fin(R);
    this.set("", 0, 0);
  }
  set(text: string, lit: number, land: number) {
    const L = Math.round(Math.max(0, Math.min(1, lit)) * 20) / 20, F = Math.round(Math.max(0, Math.min(1, land)) * 12) / 12;
    this.lcd.set(`${L > 0 ? text : ""}|${L}|${F}`, (g) => drawLcd(g, text, L, F));
    (this.glow.material as THREE.SpriteMaterial).opacity = 0.55 * F + 0.1 * L;
    this.glow.visible = F + L > 0.01;
  }
}

// ===================================================================== THE JAR
/** a little droplet face (a blue drop, two eyes, a smile) for the faces bobbing in the water */
const dropFaceTex = () => ctex("wtb_dropface", 128, 160, (g) => {
  g.clearRect(0, 0, 128, 160);
  g.beginPath(); g.moveTo(64, 6); g.bezierCurveTo(100, 60, 120, 90, 118, 110); g.arc(64, 106, 54, 0.05, Math.PI - 0.05); g.bezierCurveTo(8, 90, 28, 60, 64, 6); g.closePath();
  g.fillStyle = "#8ad8ff"; g.fill(); g.lineWidth = 7; g.strokeStyle = INK; g.stroke();
  g.fillStyle = "rgba(255,255,255,0.8)"; g.beginPath(); g.ellipse(40, 82, 9, 16, -0.4, 0, TAU); g.fill();
  for (const e of [-1, 1]) { g.fillStyle = "#fff"; g.beginPath(); g.ellipse(64 + e * 20, 104, 11, 14, 0, 0, TAU); g.fill(); g.fillStyle = INK; g.beginPath(); g.arc(64 + e * 20, 107, 6, 0, TAU); g.fill(); }
  g.lineWidth = 5; g.strokeStyle = INK; g.beginPath(); g.arc(64, 124, 13, 0.3, Math.PI - 0.3); g.stroke();
});
export const JAR_FULL_Y = JAR_H * 0.82;
const TAG_K = 0.7;   // the local water height at jar = 1 (the "0.5 kg" line)
export class Jar {
  root = new THREE.Group();
  private water: THREE.Mesh; private top: THREE.Mesh; private faces: THREE.Mesh[] = []; private tag = new THREE.Group();
  constructor() {
    const R = this.root, [jx, , jz] = JAR_L, r = JAR_R;
    // the glass: a lathe profile (flat base, straight wall, a rounded shoulder, the neck) + an opaque lip ring + base ring (inked edges)
    const prof = [[0.001, 0.004], [r - 0.025, 0.004], [r - 0.004, 0.014], [r, 0.04], [r, JAR_H - 0.075], [r - 0.012, JAR_H - 0.04], [r - 0.03, JAR_H - 0.022], [r - 0.036, JAR_H - 0.01], [r - 0.036, JAR_H]]
      .map(([a, b]) => new THREE.Vector2(a, b));
    const glass = glassMesh(new THREE.LatheGeometry(prof, 40).translate(jx, 0, jz), "#c8ecff", 0.26, 0.85); R.add(glass);
    // two bright vertical glass highlights (front-left) + a faint one (front-right): it reads as GLASS at phone size
    const hl = new THREE.MeshBasicMaterial({ color: "#ffffff", transparent: true, opacity: 0.42, depthWrite: false, side: THREE.DoubleSide });
    for (const [a0, da, op] of [[-0.95, 0.22, 1], [-0.62, 0.07, 1], [0.55, 0.09, 0.55]] as [number, number, number][]) {
      const m = new THREE.Mesh(new THREE.CylinderGeometry(r + 0.002, r + 0.002, JAR_H - 0.16, 8, 1, true, a0, da), op < 1 ? hl.clone() : hl);
      if (op < 1) (m.material as THREE.MeshBasicMaterial).opacity = 0.42 * op;
      m.position.set(jx, 0.035 + (JAR_H - 0.16) / 2, jz); m.layers.set(NOINK); m.renderOrder = 5; R.add(m);
    }
    const B = new Batch(0.32);
    B.add(new THREE.TorusGeometry(r - 0.032, 0.011, 8, 40).rotateX(Math.PI / 2).translate(jx, JAR_H - 0.004, jz), "#bfe6f8", "gloss");
    B.add(new THREE.TorusGeometry(r - 0.034, 0.007, 8, 40).rotateX(Math.PI / 2).translate(jx, JAR_H - 0.03, jz), "#bfe6f8", "gloss");
    B.add(new THREE.TorusGeometry(r - 0.012, 0.009, 8, 40).rotateX(Math.PI / 2).translate(jx, 0.01, jz), "#bfe6f8", "gloss");
    // the little wooden STEPLADDER on the screen-left side, seen in profile (an A: the front leg leans on the jar's shoulder, the back
    // leg splays left, chunky yellow treads stick out of the front leg: the droplets climb them on CONGA_PATH)
    const fb: [number, number] = [jx - r - 0.15, 0], ft: [number, number] = [jx - r + 0.0, JAR_H + 0.03], bb: [number, number] = [jx - r - 0.36, 0];
    for (const dz of [-0.08, 0.08]) {
      B.add(rod3([fb[0], fb[1], jz + dz], [ft[0], ft[1], jz + dz], 0.014, 8), "#c8884a", "paint");
      B.add(rod3([bb[0], bb[1], jz + dz], [ft[0] - 0.05, ft[1] - 0.02, jz + dz], 0.012, 8), "#a86a3a", "paint");
      B.add(cylY(0.018, 0.012, fb[0], 0.006, jz + dz, 10), "#5a3a2a", "rubber"); B.add(cylY(0.016, 0.012, bb[0], 0.006, jz + dz, 10), "#5a3a2a", "rubber");
    }
    B.add(rod3([fb[0] - 0.09, 0.2, jz - 0.08], [bb[0] + 0.07, 0.2, jz - 0.08], 0.006, 5), "#8a5432", "paint");
    B.add(rbox(0.11, 0.022, 0.2, 0.008).translate(ft[0] - 0.04, ft[1] + 0.012, jz), "#ff8a5a", "paint");
    for (let k = 1; k <= 4; k++) {
      const u = k / 5, x = fb[0] + (ft[0] - fb[0]) * u, y = fb[1] + (ft[1] - fb[1]) * u;
      B.add(rbox(0.08, 0.02, 0.19, 0.006).translate(x - 0.035, y, jz), "#ffd27a", "paint");
    }
    // the tag's string (the hole -> round the neck: short, low, never near a face)
    // (QA fix B7) the tag is 0.7x and FLIPS out from its pin only once the conga camera has landed (281-288): never sliding in cropped
    const tagX = jx + r + 0.005 + (JAR_TAG.w * TAG_K) / 2;
    B.add(rod3([jx + r - 0.03, JAR_H - 0.03, jz + 0.06], [jx + r + 0.03, JAR_FULL_Y + 0.006, jz + 0.03], 0.0035, 5), "#c8a878", "matte");
    B.build(R);
    // the FULL line: a red dashed band round the glass (3 mm outside it)
    const ln = new THREE.Mesh(new THREE.CylinderGeometry(r + 0.003, r + 0.003, 0.022, 40, 1, true), tmat(jarLineTex(), "gloss", 0.7, { alphaTest: 0.5, side: THREE.DoubleSide }));
    (ln.material as THREE.MeshPhongMaterial).map!.repeat.set(3, 1);
    ln.position.set(jx, JAR_FULL_Y, jz); R.add(ln);
    // the TAG "0.5 kg" (its pointed end touches the glass on the line)
    const tag = plane(JAR_TAG.w * TAG_K, JAR_TAG.h * TAG_K, jarTagTex(), 0.4, "matte", 0.5); tag.position.set((JAR_TAG.w * TAG_K) / 2, 0, 0); tag.rotation.z = -0.02;
    this.tag.position.set(tagX - (JAR_TAG.w * TAG_K) / 2, JAR_FULL_Y, jz + 0.03); this.tag.add(tag); R.add(this.tag);
    // the WATER: a clear blue column (scaled in y) + its bright meniscus disc
    const wm = new THREE.MeshPhongMaterial({ color: "#4ab0f0", emissive: new THREE.Color("#1a5a9a"), transparent: true, opacity: 0.78, shininess: 90, specular: new THREE.Color(0.8, 0.9, 1) });
    this.water = new THREE.Mesh(new THREE.CylinderGeometry(r - 0.012, r - 0.012, 1, 40).translate(0, 0.5, 0), wm);
    this.water.position.set(jx, 0.012, jz); this.water.renderOrder = 2; R.add(this.water);
    const tm = new THREE.MeshBasicMaterial({ map: ctex("wtb_meniscus", 256, 256, (g) => {
      const gr = g.createRadialGradient(128, 128, 20, 128, 128, 128); gr.addColorStop(0, "#9ae0ff"); gr.addColorStop(0.8, "#c8f2ff"); gr.addColorStop(0.93, "#ffffff"); gr.addColorStop(1, "#ffffff");
      g.fillStyle = gr; g.fillRect(0, 0, 256, 256);
    }), transparent: true, opacity: 0.92 });
    this.top = new THREE.Mesh(new THREE.CircleGeometry(r - 0.012, 40).rotateX(-Math.PI / 2), tm); this.top.renderOrder = 3; R.add(this.top);
    // three droplet faces bobbing just under the surface (front of the water)
    const fm = new THREE.MeshBasicMaterial({ map: dropFaceTex(), transparent: true, alphaTest: 0.4 });
    for (let k = 0; k < 3; k++) { const m = new THREE.Mesh(new THREE.PlaneGeometry(0.07, 0.0875), fm); m.renderOrder = 3; this.faces.push(m); R.add(m); }
    fin(R);
  }
  /** fill 0..1 (sleepAt.jar), lv = the local water surface height, t (s) for the wobble */
  update(fill: number, lv: number, t: number) {
    const [jx, , jz] = JAR_L, h = Math.max(0, lv - 0.012) * Math.min(1, fill / 0.02);
    const fk = Math.max(0, Math.min(1, (t * 30 - 281) / 7)), fe = fk * fk * (3 - 2 * fk);
    this.tag.visible = fe > 0.01; this.tag.scale.set(Math.max(0.01, fe), 1, 1); this.tag.rotation.y = -0.9 * (1 - fe);
    this.water.visible = this.top.visible = h > 0.002;
    this.water.scale.y = Math.max(0.001, h);
    const y = 0.012 + h;
    this.top.position.set(jx, y, jz); this.top.rotation.set(0.04 * Math.sin(t * 5.1), 0, 0.04 * Math.sin(t * 4.3 + 1));
    this.faces.forEach((m, k) => {
      const th = [0.18, 0.45, 0.72][k], on = Math.max(0, Math.min(1, (fill - th) / 0.08));
      m.visible = on > 0.01 && h > 0.06;
      const bob = 0.008 * Math.sin(t * 4 + k * 2.1);
      m.scale.setScalar(Math.max(0.01, on));
      m.position.set(jx + [-0.07, 0.02, 0.08][k], y - 0.05 + bob, jz + JAR_R - 0.03 - k * 0.012);
      m.rotation.z = 0.15 * Math.sin(t * 3 + k);
    });
  }
}
void cylX; void sph;
