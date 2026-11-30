// OWNER: agent b (interior). The SMUG DOOR (hall, shot 1): a chunky teal panelled cartoon door standing open flat against the
// hall back wall; a plain door until it wakes ("It's not you"): its two upper panels are its EYES (canvas overlay, alpha-tested
// so the ink pass outlines the eye shapes), the brass LETTERBOX is its mouth (smirk on "It's the door", a WINK on "door").
// Also the LAB DOOR (frame + open leaf, falls into lane B) and the lab's two SPOONS. Local frames: the smug door group sits at
// the hinge foot (door spans local -x, face +z); the lab door group sits at the frame's floor centre (facing +z).
import * as THREE from "three";
import { twoTone } from "../bridge/shade";
import { ctex } from "../bridge/paint";
import { rbox, merge, tint, at as place, v3, rodGeo } from "./edit_kit";
import { DOOR_W, DOOR_H, W } from "./story";

/** accumulates tinted geometry into one merged mesh (vertex colours) */
export class Bag {
  gs: THREE.BufferGeometry[] = [];
  add(g: THREE.BufferGeometry, hex: string) { this.gs.push(tint(g, hex)); return this; }
  mesh(spec = 0.15, shin = 30, shadow = true, emi = 0.05) {
    const m = twoTone(new THREE.MeshPhongMaterial({ vertexColors: true, specular: new THREE.Color(spec, spec * 0.96, spec * 0.9), shininess: shin, emissive: new THREE.Color(emi, emi * 0.7, emi * 0.6) }));
    const o = new THREE.Mesh(merge(this.gs, true), m);
    o.castShadow = shadow; o.receiveShadow = true; o.frustumCulled = false; return o;
  }
}
const INK = "#241726";
const FONT = "'Arial Black', Inter, 'Liberation Sans', Arial, sans-serif";

// ============================================================ THE SMUG DOOR
const DW = DOOR_W, DH = DOOR_H, DZ = 0.05;                 // slab thickness
const COL = { door: "#c2402e", panel: "#e0553e", panelHi: "#f58a64", brass: "#ffd466", brassD: "#c8962e" };
const FW = 768, FH = 900, FY1 = 1.95, FHM = 1.0;            // the face overlay canvas: covers y 0.95 .. 1.95 over the full door width
const cx = (x: number) => (x / DW) * FW, cy = (y: number) => ((FY1 - y) / FHM) * FH;   // door-left x (m), world y (m) -> canvas

export type SmugMode = "off" | "awake" | "smirk" | "wink";
export class SmugDoor {
  root = new THREE.Group(); private face: THREE.Mesh; private cv = document.createElement("canvas"); private tex: THREE.CanvasTexture; private key = "";
  constructor() {
    const g = this.root, B = new Bag(), Br = new Bag();
    const mid = -DW / 2;
    B.add(place(rbox(DW, DH, DZ, 0.012), mid, DH / 2, DZ / 2), COL.door);
    for (const sx of [-1, 1]) {
      B.add(place(rbox(0.255, 0.68, 0.02, 0.012), mid + sx * 0.165, 1.54, DZ + 0.006), COL.panel);       // the eye panels
      B.add(place(rbox(0.255, 0.73, 0.02, 0.012), mid + sx * 0.165, 0.585, DZ + 0.006), COL.panel);      // the lower panels
      B.add(place(rbox(0.19, 0.6, 0.012, 0.01), mid + sx * 0.165, 1.54, DZ + 0.017), COL.panelHi);        // an inner bevel: a lighter step
      B.add(place(rbox(0.19, 0.64, 0.012, 0.01), mid + sx * 0.165, 0.585, DZ + 0.017), COL.panelHi);
    }
    B.add(place(rbox(DW + 0.02, 0.08, 0.09, 0.012), mid, DH + 0.04, 0.0), "#e8d8b8");                     // a cheeky lintel cap of the casing edge
    // brass: letterbox plate + slot, knob + rose + backplate + keyhole, hinges, kick plate
    Br.add(place(rbox(0.38, 0.1, 0.02, 0.012), mid, 1.07, DZ + 0.01), COL.brass);
    B.add(place(rbox(0.27, 0.032, 0.012, 0.004), mid, 1.07, DZ + 0.022), "#1a1020");
    Br.add(place(rbox(0.07, 0.24, 0.014, 0.012), mid - DW / 2 + 0.1, 0.98, DZ + 0.007), COL.brass);
    Br.add(place(new THREE.CylinderGeometry(0.036, 0.036, 0.012, 18), mid - DW / 2 + 0.1, 1.0, DZ + 0.018, Math.PI / 2), COL.brassD);
    Br.add(place(new THREE.SphereGeometry(0.04, 18, 12), mid - DW / 2 + 0.1, 1.0, DZ + 0.06), COL.brass);
    Br.add(place(new THREE.CylinderGeometry(0.012, 0.012, 0.05, 10), mid - DW / 2 + 0.1, 1.0, DZ + 0.034, Math.PI / 2), COL.brassD);
    Br.add(place(rbox(0.03, 0.05, 0.012, 0.006), mid - DW / 2 + 0.1, 0.86, DZ + 0.012), COL.brassD);
    for (const y of [0.3, 1.0, 1.7]) { Br.add(place(rbox(0.05, 0.14, 0.012, 0.005), -0.03, y, DZ + 0.006), COL.brass); Br.add(place(new THREE.CylinderGeometry(0.014, 0.014, 0.15, 10), -0.012, y, DZ + 0.01), COL.brassD); }
    Br.add(place(rbox(DW - 0.12, 0.2, 0.012, 0.006), mid, 0.12, DZ + 0.006), COL.brass);                 // kick plate
    for (const sx of [-1, 1]) for (const sy of [-1, 1]) Br.add(place(new THREE.SphereGeometry(0.008, 6, 6), mid + sx * (DW / 2 - 0.09), 0.12 + sy * 0.07, DZ + 0.013), COL.brassD);
    // an "MIND THE STEP" plaque on a lower panel
    const pl = ctex("dr_plaque", 512, 128, (c) => {
      c.fillStyle = "#e8c468"; c.fillRect(0, 0, 512, 128); c.strokeStyle = "#8a6420"; c.lineWidth = 8; c.strokeRect(5, 5, 502, 118);
      c.fillStyle = "#4a3410"; c.font = `900 56px ${FONT}`; c.textAlign = "center"; c.textBaseline = "middle"; c.fillText("MIND THE STEP", 256, 66);
    });
    const plq = new THREE.Mesh(new THREE.PlaneGeometry(0.22, 0.055), twoTone(new THREE.MeshLambertMaterial({ map: pl })));
    plq.position.set(mid + 0.165, 0.5, DZ + 0.0175); plq.receiveShadow = true; g.add(plq);
    g.add(B.mesh(0.1, 26, true, 0.13), Br.mesh(0.7, 70, false, 0.3));
    // the face overlay (alpha-tested: the ink pass outlines the eye + mouth shapes)
    this.cv.width = FW; this.cv.height = FH;
    this.tex = new THREE.CanvasTexture(this.cv); this.tex.colorSpace = THREE.SRGBColorSpace; this.tex.anisotropy = 8;
    this.face = new THREE.Mesh(new THREE.PlaneGeometry(DW, FHM), twoTone(new THREE.MeshLambertMaterial({ map: this.tex, alphaTest: 0.5, emissive: "#ffffff", emissiveMap: this.tex, emissiveIntensity: 0.22 })));
    this.face.position.set(mid, FY1 - FHM / 2, DZ + 0.0285); this.face.visible = false; g.add(this.face);
    g.traverse((o) => { o.frustumCulled = false; });
  }
  /** mode + lid openness 0..4 (steps) + pupil look (-1 left .. 1 right: BEAN is to the right of the door) */
  set(mode: SmugMode, lid: number, look: number) {
    this.face.visible = mode !== "off";
    if (mode === "off") return;
    const key = `${mode}|${lid}|${look}`;
    if (key === this.key) return; this.key = key;
    const g = this.cv.getContext("2d")!; g.clearRect(0, 0, FW, FH); g.lineJoin = "round"; g.lineCap = "round";
    const INKW = 11, open = lid / 4;
    const eyes: [number, number][] = [[cx(0.425 - 0.165), cy(1.52)], [cx(0.425 + 0.165), cy(1.52)]];
    const smug = mode === "smirk" || mode === "wink";
    eyes.forEach(([ex, ey], i) => {
      const rx = 94, ry = 128, winking = mode === "wink" && i === 0;
      if (winking) {                                              // a happy squeezed-shut wink: a curved lash line + a glint
        g.strokeStyle = INK; g.lineWidth = 17; g.beginPath(); g.moveTo(ex - rx * 0.85, ey + 14); g.quadraticCurveTo(ex, ey - 58, ex + rx * 0.85, ey + 14); g.stroke();
        for (const [lx, ly, a] of [[-0.72, 0.05, 2.5], [0.72, 0.05, 0.7]] as number[][]) { g.lineWidth = 11; g.beginPath(); g.moveTo(ex + lx * rx, ey + ly * 40 + 10); g.lineTo(ex + lx * rx + Math.cos(a) * 30 * Math.sign(lx), ey + ly * 40 + 10 - Math.abs(Math.sin(a)) * 34); g.stroke(); }
        return;
      }
      // the eye: white almond + inked rim, the pupil, then the heavy lid (door-coloured, inked edge) closing from the top
      const bigger = smug ? 0.8 : 1, c = smug ? 0.5 : 1 - open * 0.95;
      g.fillStyle = "#fffbef"; g.strokeStyle = INK; g.lineWidth = INKW + 3;
      g.beginPath(); g.ellipse(ex, ey, rx, ry, 0, 0, Math.PI * 2); g.fill(); g.stroke();
      const px = ex + look * 36, py = ey + 14 - (smug ? 6 : 0);
      g.save(); g.beginPath(); g.ellipse(ex, ey, rx - 4, ry - 4, 0, 0, Math.PI * 2); g.clip();
      g.fillStyle = INK; g.beginPath(); g.ellipse(px, py, 38 * bigger + 8, 52 * bigger + 10, 0, 0, Math.PI * 2); g.fill();
      g.fillStyle = "#ffffff"; g.beginPath(); g.arc(px - 11, py - 20, 11, 0, Math.PI * 2); g.fill();
      const lidY = ey - ry + c * 2 * ry;
      g.fillStyle = COL.panel; g.fillRect(ex - rx - 6, ey - ry - 8, rx * 2 + 12, lidY - (ey - ry - 8));
      g.strokeStyle = INK; g.lineWidth = INKW; g.beginPath(); g.moveTo(ex - rx - 4, lidY + (smug ? 8 : 0)); g.lineTo(ex + rx + 4, lidY - (smug && i === 1 ? 12 : 0)); g.stroke();
      g.restore();
    });
    // brows: awake = worried-neutral; smug = left flat + low, right one arched HIGH
    g.strokeStyle = INK; g.lineWidth = 17;
    const brow = (ex: number, ey: number, kind: number) => {
      g.beginPath();
      if (kind === 0) { g.moveTo(ex - 78, ey - 148); g.quadraticCurveTo(ex, ey - 168, ex + 78, ey - 142); }
      else if (kind === 1) { g.moveTo(ex - 84, ey - 112); g.lineTo(ex + 80, ey - 104); }                 // flat, heavy
      else { g.moveTo(ex - 84, ey - 118); g.quadraticCurveTo(ex - 10, ey - 196, ex + 86, ey - 150); }       // arched high: the smug brow
      g.stroke();
    };
    brow(eyes[0][0], eyes[0][1], smug ? (mode === "wink" ? 2 : 1) : 0); brow(eyes[1][0], eyes[1][1], smug ? 2 : 0);
    // the mouth: the brass letterbox is the slot; smug = a long crooked grin curling up on one side, cheek creases + a gleam
    const mx = cx(0.425), my = cy(1.07);
    if (!smug) {
      g.fillStyle = "#1a1020"; g.strokeStyle = INK; g.lineWidth = 10; g.beginPath(); g.ellipse(mx, my, 70, 24, 0, 0, Math.PI * 2); g.fill(); g.stroke();      // a small flat "o"
    } else {
      g.fillStyle = "#1a1020"; g.strokeStyle = INK; g.lineWidth = 14;
      g.beginPath(); g.moveTo(mx - 150, my + 6); g.quadraticCurveTo(mx - 20, my + 70, mx + 130, my - 34); g.quadraticCurveTo(mx + 30, my + 10, mx - 150, my + 6); g.closePath(); g.fill(); g.stroke();
      g.fillStyle = "#fffbef"; g.beginPath(); g.moveTo(mx - 100, my + 18); g.quadraticCurveTo(mx - 10, my + 44, mx + 90, my - 12); g.quadraticCurveTo(mx + 10, my + 12, mx - 100, my + 18); g.closePath(); g.fill();   // a row of teeth
      g.strokeStyle = INK; g.lineWidth = 9; g.beginPath(); g.moveTo(mx + 128, my - 38); g.quadraticCurveTo(mx + 158, my - 70, mx + 150, my - 104); g.stroke();       // the cheek crease
      g.beginPath(); g.moveTo(mx - 152, my + 2); g.quadraticCurveTo(mx - 176, my - 12, mx - 172, my - 34); g.stroke();
      if (mode === "wink") { g.fillStyle = "#fffbef"; g.strokeStyle = INK; g.lineWidth = 6; g.beginPath(); g.moveTo(mx + 88, my - 30); g.lineTo(mx + 96, my - 8); g.lineTo(mx + 118, my - 36); g.closePath(); g.fill(); g.stroke(); }
    }
    this.tex.needsUpdate = true;
  }
}
/** the frame the smug door is in at time t (own timeline off the story's words: awake from "It's not you", smug from "It's the door") */
export const smugState = (t: number): { mode: SmugMode; lid: number; look: number } => {
  const tw = W.its - 0.05;
  if (t < tw) return { mode: "off", lid: 0, look: 0 };
  const lid = Math.min(4, Math.max(1, Math.floor(((t - tw) / 0.28) * 4) + 1));            // the lids open over ~9 frames, never a pop
  const look = t < W.its + 0.35 ? 0 : t < W.its + 0.7 ? 1 : 0;                              // a sleepy glance toward BEAN, then back at us
  return { mode: "awake", lid, look };
};

// ============================================================ THE LAB DOOR
const LW = 0.55, LH = 1.1;
export class LabDoor {
  root = new THREE.Group(); private leaf = new THREE.Group(); private light: THREE.MeshBasicMaterial;
  constructor(lw = LW, lh = LH) {
    const g = this.root, B = new Bag(), S = new Bag();
    const WH = "#eef2f6", BL = "#3a6ad0";
    for (const s of [-1, 1]) B.add(place(rbox(0.1, lh + 0.02, 0.18, 0.02), s * (lw / 2 + 0.05), lh / 2 + 0.01, 0), WH);
    B.add(place(rbox(lw + 0.3, 0.16, 0.18, 0.025), 0, lh + 0.08, 0), WH);                                   // the lintel
    for (let i = 0; i < 7; i++) B.add(place(rbox(0.06, 0.06, 0.012, 0.004), -0.27 + i * 0.09, lh + 0.08, 0.096), i % 2 ? "#1a1a22" : "#ffd23a");   // hazard stripe
    B.add(place(rbox(lw + 0.04, 0.02, 0.19, 0.006), 0, 0.01, 0), "#8a94a4");                                // threshold
    for (const s of [-1, 1]) B.add(place(rbox(0.11, 0.1, 0.2, 0.012), s * (lw / 2 + 0.05), 0.05, 0), BL);   // blue feet
    B.add(place(new THREE.CylinderGeometry(0.05, 0.06, 0.04, 14), 0, lh + 0.18, 0), "#5a6070");               // the beacon base
    g.add(B.mesh(0.2, 40));
    const dome = new THREE.Mesh(new THREE.SphereGeometry(0.052, 16, 10, 0, Math.PI * 2, 0, Math.PI / 2), this.light = new THREE.MeshBasicMaterial({ color: new THREE.Color(2.2, 0.25, 0.2) }));
    dome.position.set(0, lh + 0.2, 0); g.add(dome);
    // the "TEST DOOR" sign on the lintel
    const sg = ctex("dr_testdoor", 512, 112, (c) => {
      c.fillStyle = "#1a1a22"; c.fillRect(0, 0, 512, 112); c.strokeStyle = "#ffd23a"; c.lineWidth = 8; c.strokeRect(6, 6, 500, 100);
      c.fillStyle = "#ffd23a"; c.font = `900 66px ${FONT}`; c.textAlign = "center"; c.textBaseline = "middle"; c.fillText("TEST DOOR", 256, 60);
    });
    const sign = new THREE.Mesh(new THREE.PlaneGeometry(0.46, 0.1), twoTone(new THREE.MeshLambertMaterial({ map: sg })));
    sign.position.set(0, lh + 0.08, 0.1); sign.receiveShadow = true; g.add(sign);
    void S;
    // the open leaf, hinged on the left jamb, swung back (away from the camera)
    const Lf = new Bag();
    Lf.add(place(rbox(lw - 0.01, lh - 0.02, 0.045, 0.01), (lw - 0.01) / 2, lh / 2, 0), "#f6f8fa");
    Lf.add(place(rbox(lw - 0.2, lh * 0.46, 0.02, 0.01), (lw - 0.01) / 2, lh * 0.66, 0.025), "#9fd4f0");        // a porthole-ish window
    Lf.add(place(rbox(lw - 0.2, lh * 0.2, 0.02, 0.01), (lw - 0.01) / 2, lh * 0.2, 0.025), "#dde4ec");
    Lf.add(place(new THREE.SphereGeometry(0.03, 12, 8), lw - 0.08, lh * 0.5, 0.05), "#c8ccd8");
    this.leaf.add(Lf.mesh(0.3, 50)); this.leaf.position.set(-lw / 2, 0, 0); this.leaf.rotation.y = 1.75; g.add(this.leaf);
    g.traverse((o) => { o.frustumCulled = false; });
  }
  /** t = seconds (blinking beacon: slow, steady holds) */
  update(t: number) { const k = Math.floor(t * 2) % 2 ? 0.35 : 1; this.light.color.setRGB(2.2 * k, 0.25 * k, 0.2 * k); }
}

// ============================================================ the lab's SPOONS (chrome, resting on the pedestal cushions)
export class Spoon {
  root = new THREE.Group();
  constructor() {
    const B = new Bag();
    const bowl = new THREE.SphereGeometry(0.06, 20, 12); bowl.scale(0.8, 0.4, 1.15); B.add(place(bowl, 0, 0.03, 0), "#e8ecf8");
    const dent = new THREE.SphereGeometry(0.05, 16, 10); dent.scale(0.72, 0.3, 1.0); B.add(place(dent, 0, 0.052, 0), "#9aa4bc");
    B.add(rodGeo(v3(0, 0.03, 0.08), v3(0, 0.15, 0.3), 0.011, 8, 0.0075), "#e8ecf8");
    const end = new THREE.SphereGeometry(0.02, 10, 8); end.scale(1, 0.5, 1.3); B.add(place(end, 0, 0.152, 0.31), "#e8ecf8");
    const m = B.mesh(0.9, 90, true, 0.18); this.root.add(m); this.root.scale.setScalar(1.5);
  }
}
