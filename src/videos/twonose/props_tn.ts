// OWNER: agent b (interior / props). THE SCROLL STAND of THE STOA (props.ts holds the contract + the Props class): a wooden hanging-scroll
// stand (two posts with turned finials, splayed feet, bronze hooks) and a parchment scroll hanging from its top rod. The paper UNROLLS
// downward (only grows): the revealed part is cropped by UV (the letters are revealed, never squashed) while the weighted bottom rod rolls
// down, its paper roll thinning. The sheet: aged parchment, a sepia meander border, "2,300" / "YEARS" / "AGO" in hand-lettered sepia
// capitals (three lines: big enough to read at phone size). No other words.
import * as THREE from "three";
import { TN_PAL, SCROLL_W, SCROLL_L } from "./story";
import { handLine, hrnd } from "./props_hand";
import { Batch, cylX, sph } from "./body_mat";
import { rbox } from "./body_kit";

/** the scroll (local: origin = SCROLL_L = the OPEN sheet's centre): w x h, the top rod at y = h / 2 (rod radius r), the stand's posts at +-px */
export const SCROLL = { w: SCROLL_W, h: 0.88, r: 0.021, roll: 0.02, px: SCROLL_W / 2 + 0.1, z: 0.0 };
const SPX = 1652, SW = Math.round(SCROLL.w * SPX), SH = Math.round(SCROLL.h * SPX);

const sheetTex = () => {
  const cv = document.createElement("canvas"); cv.width = SW; cv.height = SH; const g = cv.getContext("2d")!, W = SW, H = SH;
  // aged parchment: warm gradient, foxing, fibres, darker edges
  const gr = g.createRadialGradient(W * 0.45, H * 0.42, 60, W / 2, H / 2, H * 0.75); gr.addColorStop(0, "#fffaec"); gr.addColorStop(0.6, "#fbefd2"); gr.addColorStop(1, "#ead4a4"); // (QA-B fix 22) a light cream sheet
  g.fillStyle = gr; g.fillRect(0, 0, W, H);
  for (let i = 0; i < 60; i++) { const x = hrnd(i, 5) * W, y = hrnd(i, 6) * H, r = 8 + 30 * hrnd(i, 7) ** 2; const fg = g.createRadialGradient(x, y, 0, x, y, r); fg.addColorStop(0, "rgba(160,100,40,0.2)"); fg.addColorStop(1, "rgba(160,100,40,0)"); g.fillStyle = fg; g.fillRect(x - r, y - r, 2 * r, 2 * r); }
  for (let i = 0; i < 50; i++) { g.strokeStyle = "rgba(150,110,60,0.08)"; g.lineWidth = 2; const y = hrnd(i, 8) * H; g.beginPath(); g.moveTo(0, y); g.bezierCurveTo(W * 0.3, y + 20 * (hrnd(i, 9) - 0.5), W * 0.7, y - 20 * (hrnd(i, 10) - 0.5), W, y + 10 * (hrnd(i, 11) - 0.5)); g.stroke(); }
  const eg = g.createLinearGradient(0, 0, W, 0); eg.addColorStop(0, "rgba(120,70,30,0.25)"); eg.addColorStop(0.06, "rgba(120,70,30,0)"); eg.addColorStop(0.94, "rgba(120,70,30,0)"); eg.addColorStop(1, "rgba(120,70,30,0.25)"); g.fillStyle = eg; g.fillRect(0, 0, W, H);
  const SEP = TN_PAL.sepia;
  // the meander (Greek key) bands, top + bottom
  const meander = (y0: number, s: number) => {
    g.strokeStyle = SEP; g.lineWidth = s * 0.16; g.lineJoin = "miter"; g.lineCap = "square";
    const x0 = 70, n = Math.floor((W - 140) / s), off = (W - 140 - n * s) / 2;
    g.beginPath(); g.moveTo(x0 + off, y0 - s * 0.62); g.lineTo(W - x0 - off, y0 - s * 0.62); g.moveTo(x0 + off, y0 + s * 0.62); g.lineTo(W - x0 - off, y0 + s * 0.62); g.stroke();
    for (let i = 0; i < n; i++) {
      const x = x0 + off + i * s; g.beginPath();
      g.moveTo(x, y0 + s * 0.4); g.lineTo(x, y0 - s * 0.4); g.lineTo(x + s * 0.7, y0 - s * 0.4); g.lineTo(x + s * 0.7, y0 + s * 0.15); g.lineTo(x + s * 0.25, y0 + s * 0.15); g.lineTo(x + s * 0.25, y0 - s * 0.12); g.stroke();
      g.beginPath(); g.moveTo(x, y0 + s * 0.4); g.lineTo(x + s, y0 + s * 0.4); g.stroke();
    }
  };
  meander(0.07 * SPX, 0.05 * SPX); meander(H - 0.07 * SPX, 0.05 * SPX);
  // THE WORDS: "2,300" / "YEARS" / "AGO" (sepia brush caps, a faint second pass for the ink's grain)
  const lines: [string, number, number][] = [["2,300", 0.19, 0.315], ["YEARS", 0.165, 0.54], ["AGO", 0.165, 0.76]];
  for (const [s, capM, yM] of lines) {
    const cap = capM * SPX;
    handLine(g, s, W / 2, yM * SPX, cap, "#2e1608", { sw: 0.19, gap: 0.09, maxW: W - 0.1 * SPX, seed: s.length * 3 + 1, wob: 1.1 });
    g.save(); g.globalAlpha = 0.25; g.translate(3, 2); handLine(g, s, W / 2, yM * SPX, cap, "#4a2a14", { sw: 0.08, gap: 0.2, maxW: W - 0.1 * SPX, seed: s.length * 3 + 1, wob: 1.1 }); g.restore();
  }
  const t = new THREE.CanvasTexture(cv); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; t.generateMipmaps = true; t.minFilter = THREE.LinearMipmapLinearFilter;
  return t;
};

export class ScrollStand {
  grp = new THREE.Group(); private geo: THREE.PlaneGeometry; private bottom: THREE.Group; private paper: THREE.Mesh; private ny = 30;
  constructor(parent: THREE.Object3D) {
    const S = SCROLL, B = new Batch(0.26), wood = "#a8743e", woodDk = "#7a4f2a", bronze = TN_PAL.bronze, top = S.h / 2, floor = -SCROLL_L[1];
    // the stand: two posts (+ turned finials), splayed feet, a stretcher low down, bronze hooks that carry the top rod
    for (const s of [-1, 1]) {
      B.add(rbox(0.045, top + 0.12 - floor, 0.045, 0.008).translate(s * S.px, (top + 0.12 + floor) / 2, -0.04), wood);
      B.add(sph(0.035, s * S.px, top + 0.15, -0.04, 1, 1.2, 1, 14), woodDk);
      B.add(rbox(0.05, 0.035, 0.4, 0.01).translate(s * S.px, floor + 0.018, -0.04), woodDk);
      B.add(cylX(0.012, 0.07, s * (S.px - 0.04), top, -0.02, 10), bronze, "brass");
    }
    B.add(cylX(0.016, 2 * S.px, 0, floor + 0.22, -0.04, 10), woodDk);
    B.build(this.grp, true);
    // the top rod (+ knobs) and the bottom rod group (rod + knobs + the paper roll)
    const R = new Batch(0.26);
    R.add(cylX(S.r, S.w + 0.06, 0, top, 0, 16), woodDk); for (const s of [-1, 1]) R.add(sph(0.03, s * (S.w / 2 + 0.05), top, 0, 1, 1, 1, 14), bronze, "brass");
    R.build(this.grp, true);
    this.bottom = new THREE.Group();
    const Bt = new Batch(0.26); Bt.add(cylX(S.r, S.w + 0.06, 0, 0, 0, 16), woodDk); for (const s of [-1, 1]) Bt.add(sph(0.03, s * (S.w / 2 + 0.05), 0, 0, 1, 1, 1, 14), bronze, "brass");
    Bt.build(this.bottom, true);
    const roll = new THREE.Mesh(new THREE.CylinderGeometry(1, 1, S.w - 0.004, 24).rotateZ(Math.PI / 2), new THREE.MeshPhongMaterial({ color: "#ecd6a4", emissive: new THREE.Color(0.2, 0.17, 0.12), shininess: 8 }));
    roll.name = "roll"; roll.castShadow = true; this.bottom.add(roll); this.grp.add(this.bottom);
    // the paper
    this.geo = new THREE.PlaneGeometry(S.w, 1, 1, this.ny);
    this.paper = new THREE.Mesh(this.geo, new THREE.MeshPhongMaterial({ map: sheetTex(), side: THREE.DoubleSide, specular: new THREE.Color(0.04, 0.04, 0.04), shininess: 6, emissive: new THREE.Color(0.66, 0.58, 0.46), emissiveMap: null })); // (QA-B fix 22) torch-lit: reads light at dusk
    (this.paper.material as THREE.MeshPhongMaterial).emissiveMap = (this.paper.material as THREE.MeshPhongMaterial).map;
    this.paper.castShadow = true; this.paper.receiveShadow = true; this.grp.add(this.paper);
    this.grp.traverse((o) => { o.frustumCulled = false; });
    parent.add(this.grp); this.set(0);
  }
  /** u = the unroll 0..1 (only grows) */
  set(u: number) {
    const S = SCROLL, k = Math.max(0, Math.min(1, u)), top = S.h / 2;
    const rr = S.r + S.roll * (1 - k) + 0.004; // the bottom rod + the paper still wound on it
    const yRod = top - (S.r + rr) * (1 - k) - S.h * k, L = Math.max(0.0005, top - S.r - yRod);
    const p = this.geo.attributes.position as THREE.BufferAttribute, uv = this.geo.attributes.uv as THREE.BufferAttribute;
    for (let i = 0; i < p.count; i++) {
      const row = Math.floor(i / 2), a = row / this.ny;
      p.setXYZ(i, (i % 2 ? 0.5 : -0.5) * S.w, top - S.r - a * L, S.r + 0.003 + 0.008 * Math.sin(Math.PI * a) * k); uv.setXY(i, i % 2, 1 - (a * L) / S.h);
    }
    p.needsUpdate = true; uv.needsUpdate = true; this.geo.computeVertexNormals(); this.geo.computeBoundingSphere();
    this.paper.visible = k > 0.003;
    this.bottom.position.set(0, yRod, rr - S.r + 0.003);
    const roll = this.bottom.getObjectByName("roll")!; roll.scale.set(1, rr, rr);
    this.bottom.rotation.x = -(L / rr); // the bottom rod ROLLS as it travels down
  }
}
