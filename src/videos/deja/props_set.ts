// OWNER: agent b (interior). The PROPS builders (each LOCAL to its place; props.ts adds them to the place groups):
//   HqProps     the coffee station (a cabinet, a chunky coffee machine, a glass pot, two PLAIN mugs), the PNEUMATIC TUBE (a glass
//               tube with brass bands from the console up into the ceiling, a capsule that zips up once on the press), two cable
//               spools by the doorway, THE CLERK'S tall STOOL (STOOL_Y seat) + his little reading desk (a card-index box, a stack
//               of index cards, a pencil cup).
//   LabProps    THE WORD BOARD (a rolling whiteboard: aluminium frame, two posts on casters, five faint dashed card slots; the
//               cards BED REST TIRED DREAM YAWN (fx_port drawWordCard) pop on at CARD_F with a springy scale-in; NEVER a SLEEP
//               card), the scientist's bench (a laptop with a bar chart, a beaker rack, a mug), a rolling stool by the scanner.
//   FrontProps  THE FACT-CHECK DESK (dark wood, a green leather top, two pedestals), the IN tray (the SEEN IT! ticket lies in it
//               until frontAt.lift), the STAMP PAD (open tin, red ink), a green banker's lamp, a pencil cup, a CHECKED stack (a
//               green tick), a spike of old tickets.
//   StreetProps a blue rounded postbox (no emblem), a green litter bin, a bike hoop + a generic bicycle, two flower planters:
//               all on the kerb side / round the corner, clear of BEAN_WALK + GPA_WALK + the camera space.
import * as THREE from "three";
import {
  FPS, V3, HQ_FRONT, HQ_H, CLERK_L, STOOL_Y, WORDBOARD_L, BOARD_W, BOARD_H, CARD_H, CARD_Y, CARD_WORDS, CARD_F, LAB_BACK, FCDESK_L, FCDESK_W,
  FCDESK_D, FCDESK_Y, INTRAY_L, STAMPPAD_L, frontAt, clamp01,
} from "./story";
import { Batch, tmat, glassMesh, cylY, cylX, cylZ, sph, boxG, rod3 } from "./body_mat";
import { rbox, TAU, spr } from "./body_kit";
import { NOINK } from "../bridge/ink";
import { laptopTex, ticketTex, wordCardTex, tickedTex } from "./body_art";

const noInk = (ms: THREE.Object3D[]) => { for (const m of ms) m.traverse((o) => o.layers.set(NOINK)); return ms; };
const plane = (w: number, h: number, map: THREE.Texture, glow = 0.35, alpha = false) => {
  const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), tmat(map, "matte", glow, alpha ? { alphaTest: 0.5, side: THREE.DoubleSide } : {})); m.frustumCulled = false; m.receiveShadow = true; return m;
};
const fin = (g: THREE.Object3D) => g.traverse((o) => { o.frustumCulled = false; });

// ===================================================================== HQ
export class HqProps {
  root = new THREE.Group();
  private capsule = new THREE.Group();
  constructor() {
    const R = this.root, B = new Batch(0.3), Bn = new Batch(0.36);
    // ---- the coffee station (front-left corner) ----
    const cx = -3.45, cz = HQ_FRONT + 0.3;
    B.add(rbox(0.6, 0.9, 0.5, 0.03).translate(cx, 0.45, cz), "#6a4a3a", "paint");
    B.add(rbox(0.64, 0.04, 0.54, 0.015).translate(cx, 0.92, cz), "#e2b04a", "brass");
    B.add(rbox(0.3, 0.42, 0.3, 0.05).translate(cx - 0.08, 1.15, cz - 0.04), "#c8442a", "gloss");          // the machine
    B.add(rbox(0.3, 0.06, 0.12, 0.02).translate(cx - 0.08, 1.33, cz + 0.13), "#c8442a", "gloss");          // its brew head
    Bn.add(cylY(0.012, 0.04, cx - 0.08, 1.28, cz + 0.15, 8), "#cfd4de", "chrome");
    Bn.add(sph(0.016, cx + 0.04, 1.25, cz + 0.115, 1, 1, 1, 10), "#5aff7a", "gloss");
    for (const [mx, mc] of [[cx + 0.17, "#f4f0e8"], [cx + 0.2, "#7ab8e8"]] as [number, string][]) {
      const mz = mc === "#f4f0e8" ? cz + 0.12 : cz - 0.08;
      B.add(cylY(0.045, 0.1, mx, 0.99, mz, 20), mc, "gloss");
      Bn.add(new THREE.TorusGeometry(0.03, 0.009, 8, 16).translate(mx + 0.05, 0.99, mz), mc, "gloss");
    }
    R.add(glassMesh(cylY(0.07, 0.13, cx - 0.08, 1.0, cz + 0.12, 20), "#5a3a2a", 0.55, 0.5));
    // ---- the pneumatic tube (left of the monitor housing, up into the ceiling) ----
    const tx = -3.12, tz = HQ_FRONT + 0.12;
    const tube = new THREE.CatmullRomCurve3([new THREE.Vector3(-2.78, 1.42, -2.6), new THREE.Vector3(-2.95, 1.42, -2.72), new THREE.Vector3(tx, 1.55, tz), new THREE.Vector3(tx, 2.4, tz), new THREE.Vector3(tx, HQ_H + 0.05, tz)]);
    const tg = new THREE.TubeGeometry(tube, 64, 0.07, 18, false);
    const tm = glassMesh(tg, "#cfe8ff", 0.18, 0.7); R.add(tm);
    for (const u of [0.12, 0.35, 0.55, 0.75, 0.95]) { const p = tube.getPointAt(u), T = tube.getTangentAt(u); const ring = new THREE.TorusGeometry(0.075, 0.014, 8, 24); ring.lookAt(T); ring.translate(p.x, p.y, p.z); B.add(ring, "#e2b04a", "brass"); }
    const Bc = new Batch(0.4); Bc.add(cylY(0.055, 0.16, 0, 0, 0, 16), "#c8442a", "gloss"); Bc.add(cylY(0.058, 0.03, 0, 0.07, 0, 16), "#e2b04a", "brass"); Bc.add(cylY(0.058, 0.03, 0, -0.07, 0, 16), "#e2b04a", "brass");
    Bc.build(this.capsule); this.capsule.position.set(tx, 2.0, tz); R.add(this.capsule);
    this.tube = tube;
    // ---- two cable spools by the doorway (screen-left of it) ----
    for (const [sx, sz, r] of [[-0.55, HQ_FRONT + 0.35, 0.22], [-0.95, HQ_FRONT + 0.5, 0.16]] as [number, number, number][]) {
      B.add(cylX(r, 0.04, sx - 0.12, r, sz, 24), "#a8744a", "paint"); B.add(cylX(r, 0.04, sx + 0.12, r, sz, 24), "#a8744a", "paint");
      B.add(cylX(r * 0.7, 0.2, sx, r, sz, 24), r > 0.2 ? "#e8402a" : "#3a8ad8", "rubber");
    }
    // ---- THE CLERK'S STOOL (a tall round wooden stool, footrest ring) ----
    const [kx, , kz] = CLERK_L;
    B.add(cylY(0.21, 0.06, kx, STOOL_Y - 0.03, kz, 32), "#8a5a32", "paint");
    B.add(cylY(0.17, 0.02, kx, STOOL_Y + 0.005, kz, 32), "#3a7a4a", "paint");          // a green padded top
    for (let i = 0; i < 4; i++) { const a = (i / 4) * TAU + TAU / 8; B.add(rod3([kx + Math.cos(a) * 0.12, STOOL_Y - 0.06, kz + Math.sin(a) * 0.12], [kx + Math.cos(a) * 0.2, 0, kz + Math.sin(a) * 0.2], 0.022, 10), "#7a4a2a", "paint"); }
    B.add(new THREE.TorusGeometry(0.16, 0.014, 8, 32).rotateX(Math.PI / 2).translate(kx, 0.28, kz), "#e2b04a", "brass");
    // ---- his little reading desk (screen-right of him): a card-index box, a card stack, a pencil cup ----
    const dx = 3.3, dz = kz - 0.15, dy = 0.86;
    B.add(rbox(0.56, 0.04, 0.42, 0.015).translate(dx, dy, dz), "#8a5a32", "paint");
    for (const [ox, oz] of [[-0.24, -0.17], [0.24, -0.17], [-0.24, 0.17], [0.24, 0.17]]) B.add(boxG(0.035, dy - 0.02, 0.035, dx + ox, (dy - 0.02) / 2, dz + oz), "#6a4022", "paint");
    B.add(rbox(0.22, 0.12, 0.3, 0.012).translate(dx - 0.1, dy + 0.08, dz), "#b07c4c", "paint");
    for (let i = 0; i < 7; i++) Bn.add(boxG(0.19, 0.08, 0.004, dx - 0.1, dy + 0.15 + (i % 3) * 0.006, dz - 0.12 + i * 0.04), i === 3 ? "#ffd27a" : "#fff8ea", "matte");
    B.add(rbox(0.14, 0.03, 0.1, 0.006).translate(dx + 0.12, dy + 0.035, dz + 0.08), "#fff8ea", "matte");
    B.add(cylY(0.04, 0.1, dx + 0.15, dy + 0.07, dz - 0.1, 16), "#3a6a78", "gloss");
    for (let i = 0; i < 3; i++) Bn.add(rod3([dx + 0.15 + (i - 1) * 0.015, dy + 0.08, dz - 0.1], [dx + 0.15 + (i - 1) * 0.03, dy + 0.2, dz - 0.1 + (i - 1) * 0.01], 0.006, 6), ["#ffcc1e", "#e8402a", "#3a8ad8"][i], "paint");
    B.build(R); noInk(Bn.build(R));
    fin(R);
  }
  private tube: THREE.CatmullRomCurve3;
  update(id: number, t: number) {
    // the capsule zips up the tube once after the SEEN IT! press (60-74: a memo "to the archive"), then is gone into the ceiling
    const f = t * FPS, u = id === 2 || id === 3 ? clamp01((f - 60) / 14) : 1;
    const k = 0.42 + 0.58 * u * u;
    const p = this.tube.getPointAt(Math.min(0.999, k)); this.capsule.position.copy(p);
    this.capsule.visible = k < 0.97;
  }
}
export const STOOL_LOCAL: V3 = [CLERK_L[0], STOOL_Y, CLERK_L[2]];

// ===================================================================== LAB
export class LabProps {
  root = new THREE.Group();
  private cards: THREE.Mesh[] = [];
  constructor() {
    const R = this.root, B = new Batch(0.32), Bn = new Batch(0.36);
    // ---- THE WORD BOARD: a rolling whiteboard ----
    const [bx, by, bz] = WORDBOARD_L, fw = 0.045;
    B.add(rbox(BOARD_W, BOARD_H, 0.03, 0.01).translate(bx, by, bz), "#fbfaf4", "gloss");
    B.add(rbox(BOARD_W + 2 * fw, fw, 0.05, 0.012).translate(bx, by + BOARD_H / 2 + fw / 2, bz), "#c8ccd4", "chrome");
    B.add(rbox(BOARD_W + 2 * fw, fw, 0.05, 0.012).translate(bx, by - BOARD_H / 2 - fw / 2, bz), "#c8ccd4", "chrome");
    for (const s of [-1, 1]) B.add(rbox(fw, BOARD_H + 2 * fw, 0.05, 0.012).translate(bx + s * (BOARD_W / 2 + fw / 2), by, bz), "#c8ccd4", "chrome");
    B.add(rbox(BOARD_W * 0.7, 0.03, 0.08, 0.01).translate(bx, by - BOARD_H / 2 - fw - 0.02, bz + 0.04), "#c8ccd4", "chrome");   // the marker ledge
    for (const s of [-1, 1]) {
      const px = bx + s * (BOARD_W / 2 + fw + 0.03);
      B.add(cylY(0.022, by + BOARD_H / 2 + 0.1, px, (by + BOARD_H / 2 + 0.1) / 2, bz, 12), "#9aa0aa", "chrome");
      B.add(rbox(0.06, 0.04, 0.5, 0.015).translate(px, 0.07, bz), "#5a6070", "gloss");
      for (const oz of [-0.22, 0.22]) Bn.add(sph(0.03, px, 0.03, bz + oz, 1, 1, 1, 10), "#2a2630", "rubber");
    }
    // the faint dashed card slots (painted on the board 2 mm off)
    const slot = slotTex();
    CARD_Y.forEach((y) => { const m = plane(CARD_H * 2.6 + 0.04, CARD_H + 0.04, slot, 0.3, true); m.position.set(bx, y, bz + 0.017); m.layers.set(NOINK); R.add(m); });
    // markers on the ledge
    ["#2a6ad8", "#e8402a", "#2a9a3a"].forEach((c, i) => Bn.add(cylX(0.012, 0.12, bx - 0.15 + i * 0.15, by - BOARD_H / 2 - fw, bz + 0.05, 10), c, "gloss"));
    // the cards (pop on in story order)
    CARD_WORDS.forEach((w, i) => { const m = plane(CARD_H * 2.6, CARD_H, wordCardTex(w), 0.45, true); m.position.set(bx, CARD_Y[i], bz + 0.03); m.visible = false; m.castShadow = true; R.add(m); this.cards.push(m); });
    // ---- the scientist's bench (back-left corner): a laptop, a beaker rack, a mug ----
    const sx = -2.45, sz = LAB_BACK + 0.32, sy = 0.9;
    B.add(rbox(1.1, 0.05, 0.6, 0.015).translate(sx, sy, sz), "#e8e8ec", "gloss");
    B.add(rbox(1.06, sy - 0.05, 0.56, 0.02).translate(sx, (sy - 0.05) / 2, sz), "#a8c8d8", "paint");
    B.add(rbox(0.34, 0.02, 0.24, 0.006).translate(sx + 0.2, sy + 0.035, sz + 0.06), "#3a3e48", "gloss");
    const lid = new THREE.Group(); lid.position.set(sx + 0.2, sy + 0.045, sz - 0.06); lid.rotation.x = -0.32; R.add(lid);
    const Bl = new Batch(0.32); Bl.add(rbox(0.34, 0.22, 0.012, 0.006).translate(0, 0.11, 0), "#3a3e48", "gloss"); Bl.build(lid);
    const scr = plane(0.3, 0.19, laptopTex(), 0.8); scr.position.set(0, 0.11, 0.0075); lid.add(scr);
    B.add(rbox(0.3, 0.05, 0.1, 0.01).translate(sx - 0.25, sy + 0.05, sz - 0.05), "#5a6070", "gloss");
    [["#7ad8ff", 0.14], ["#ff9ab8", 0.11], ["#b8ff7a", 0.16]].forEach(([c, h], i) => R.add(glassMesh(cylY(0.03, h as number, sx - 0.35 + i * 0.1, sy + 0.025 + (h as number) / 2, sz - 0.05, 16), c as string, 0.45, 0.5)));
    B.add(cylY(0.045, 0.1, sx - 0.05, sy + 0.075, sz + 0.12, 18), "#ffcc3a", "gloss");
    // ---- a rolling stool by the scanner (screen-right, clear of the camera space) ----
    B.add(cylY(0.2, 0.07, 2.75, 0.55, -0.35, 28), "#3a8ad8", "gloss");
    B.add(cylY(0.03, 0.45, 2.75, 0.3, -0.35, 10), "#9aa0aa", "chrome");
    for (let i = 0; i < 5; i++) { const a = (i / 5) * TAU; B.add(rod3([2.75, 0.07, -0.35], [2.75 + Math.cos(a) * 0.24, 0.04, -0.35 + Math.sin(a) * 0.24], 0.018, 8), "#5a6070", "chrome"); }
    B.build(R); noInk(Bn.build(R));
    fin(R);
  }
  update(_id: number, t: number) {
    const f = t * FPS;
    this.cards.forEach((m, i) => {
      const tau = (f - CARD_F[i]) / FPS, s = tau <= 0 ? 0 : spr(tau, 9, 18);
      m.visible = s > 0.01; m.scale.set(Math.max(0.01, s), Math.max(0.01, s), 1);
      m.rotation.z = tau > 0 ? 0.08 * Math.exp(-tau / 0.12) * Math.sin(tau * 30) : 0;
    });
  }
}
let SLOT: THREE.Texture | null = null;
const slotTex = () => {
  if (SLOT) return SLOT;
  const cv = document.createElement("canvas"); cv.width = 512; cv.height = 220; const g = cv.getContext("2d")!;
  g.clearRect(0, 0, 512, 220); g.setLineDash([26, 18]); g.lineWidth = 7; g.strokeStyle = "rgba(120,140,170,0.55)"; g.strokeRect(10, 10, 492, 200);
  SLOT = new THREE.CanvasTexture(cv); SLOT.colorSpace = THREE.SRGBColorSpace; return SLOT;
};

// ===================================================================== THE FACT-CHECK OFFICE
export class FrontProps {
  root = new THREE.Group();
  private tray = new THREE.Group();
  constructor() {
    const R = this.root, B = new Batch(0.3), Bn = new Batch(0.36);
    const [dx, , dz] = FCDESK_L, W = FCDESK_W, D = FCDESK_D, Y = FCDESK_Y, pw = 0.46;
    // ---- THE DESK: a dark wooden pedestal desk, a green leather inset top ----
    B.add(rbox(W, 0.05, D, 0.02).translate(dx, Y - 0.025, dz), "#4a2e1e", "gloss");
    B.add(rbox(W - 0.14, 0.006, D - 0.14, 0.003).translate(dx, Y + 0.002, dz), "#2e6a46", "paint");
    for (const s of [-1, 1]) {
      const px = dx + s * (W / 2 - pw / 2 - 0.02);
      B.add(rbox(pw, Y - 0.06, D - 0.04, 0.02).translate(px, (Y - 0.06) / 2 + 0.01, dz), "#5a3624", "paint");
      for (let k = 0; k < 3; k++) {
        const y = 0.16 + k * 0.23;
        B.add(rbox(pw - 0.06, 0.19, 0.02, 0.012).translate(px, y, dz + D / 2 - 0.01), "#6a4430", "paint");
        Bn.add(cylX(0.012, 0.1, px, y, dz + D / 2 + 0.012, 10), "#e2b04a", "brass");
      }
    }
    B.add(rbox(W - 2 * pw - 0.04, Y - 0.32, 0.03, 0.01).translate(dx, Y - 0.05 - (Y - 0.32) / 2, dz - D / 2 + 0.12), "#4a2e1e", "paint");   // the modesty panel (set back)
    // ---- the IN tray (wood) with the SEEN IT! ticket lying in it ----
    const [ix, iy, iz] = INTRAY_L;
    B.add(rbox(0.36, 0.012, 0.27, 0.004).translate(ix, iy + 0.006, iz), "#a8744a", "paint");
    for (const s of [-1, 1]) { B.add(boxG(0.012, 0.05, 0.27, ix + s * 0.174, iy + 0.03, iz), "#8a5a32", "paint"); B.add(boxG(0.36, 0.05, 0.012, ix, iy + 0.03, iz + s * 0.129), "#8a5a32", "paint"); }
    const tk = plane(0.26, 0.26 * 0.56, ticketTex(0), 0.45, true); tk.rotation.set(-Math.PI / 2, 0, 0.12); tk.position.set(0, 0, 0); this.tray.add(tk);
    this.tray.position.set(ix, iy + 0.016, iz + 0.01); R.add(this.tray);
    // ---- the STAMP PAD: an open tin with a red ink pad, its lid hinged up at the back ----
    const [px2, py2, pz2] = STAMPPAD_L;
    B.add(rbox(0.2, 0.026, 0.13, 0.006).translate(px2, py2 + 0.013, pz2), "#3a3e48", "gloss");
    B.add(rbox(0.17, 0.006, 0.1, 0.003).translate(px2, py2 + 0.028, pz2), "#d0242a", "paint");
    B.add(rbox(0.2, 0.012, 0.13, 0.004).rotateX(-1.25).translate(px2, py2 + 0.085, pz2 - 0.085), "#3a3e48", "gloss");
    // ---- a green banker's lamp (back-right) ----
    const lx = 0.66, lz = dz - 0.2;
    B.add(rbox(0.2, 0.03, 0.12, 0.012).translate(lx, Y + 0.015, lz), "#c8942a", "brass");
    B.add(cylY(0.012, 0.3, lx, Y + 0.17, lz, 10), "#c8942a", "brass");
    const shade = new THREE.CylinderGeometry(0.075, 0.075, 0.34, 24, 1, true, Math.PI / 2, Math.PI); shade.rotateZ(Math.PI / 2); shade.translate(lx, Y + 0.33, lz + 0.02);
    B.add(shade, "#1e7a4a", "gloss", THREE.DoubleSide);
    const bulb = new THREE.Mesh(new THREE.CylinderGeometry(0.02, 0.02, 0.26, 10).rotateZ(Math.PI / 2), new THREE.MeshBasicMaterial({ color: new THREE.Color(1.2, 1.0, 0.7), toneMapped: false }));
    bulb.position.set(lx, Y + 0.3, lz + 0.02); bulb.layers.set(NOINK); R.add(bulb);
    // ---- a pencil cup (back-left), a spike of old tickets, the CHECKED stack ----
    B.add(cylY(0.045, 0.11, -0.74, Y + 0.055, dz - 0.18, 18), "#3a6a78", "gloss");
    for (let i = 0; i < 4; i++) Bn.add(rod3([-0.74 + (i - 1.5) * 0.015, Y + 0.08, dz - 0.18], [-0.74 + (i - 1.5) * 0.035, Y + 0.22, dz - 0.18 + (i % 2 ? 0.02 : -0.02)], 0.006, 6), ["#ffcc1e", "#e8402a", "#ffcc1e", "#3a8ad8"][i], "paint");
    B.add(cylY(0.05, 0.015, -0.34, Y + 0.008, dz - 0.22, 18), "#2a2630", "gloss"); Bn.add(cylY(0.004, 0.16, -0.34, Y + 0.09, dz - 0.22, 6), "#cfd4de", "chrome");
    for (let i = 0; i < 4; i++) Bn.add(boxG(0.1, 0.003, 0.06, -0.34, Y + 0.03 + i * 0.012, dz - 0.22).rotateY(i * 0.5), "#fff3d6", "matte");
    for (let i = 0; i < 5; i++) B.add(boxG(0.16, 0.004, 0.095, 0.16 + (i % 2) * 0.006, Y + 0.004 + i * 0.005, dz - 0.2), "#fff3d6", "matte");
    const tick = plane(0.16, 0.095, tickedTex(), 0.4); tick.rotation.x = -Math.PI / 2; tick.position.set(0.16, Y + 0.03, dz - 0.2); tick.layers.set(NOINK); R.add(tick);
    B.build(R); noInk(Bn.build(R));
    fin(R);
  }
  update(id: number, t: number) { this.tray.visible = id !== 8 || t * 30 < 592.5; void frontAt; }   // cam pass: cast lifts it from 593
}

// ===================================================================== THE STREET (kerb side + round the corner)
export class StreetProps {
  root = new THREE.Group();
  constructor() {
    const R = this.root, B = new Batch(0.3), Bn = new Batch(0.34);
    // a stubby blue postbox on the kerb (no emblem: a slot + a little plate)
    const [qx, qz] = [-1.38, -2.75];
    B.add(cylY(0.2, 0.95, qx, 0.5, qz, 28), "#2a5ab8", "gloss");
    B.add(new THREE.SphereGeometry(0.22, 28, 12, 0, TAU, 0, Math.PI / 2).scale(1, 0.55, 1).translate(qx, 0.97, qz), "#2a5ab8", "gloss");
    B.add(cylY(0.225, 0.05, qx, 0.97, qz, 28), "#1a3a7a", "gloss"); B.add(cylY(0.23, 0.06, qx, 0.03, qz, 28), "#1a2a4a", "paint");
    B.add(rbox(0.18, 0.035, 0.04, 0.01).translate(qx, 0.8, qz + 0.19), "#0e1a3a", "paint");
    Bn.add(rbox(0.1, 0.07, 0.01, 0.004).translate(qx, 0.62, qz + 0.2), "#fff3d6", "matte");
    // a green litter bin (kerb, toward the camera)
    const [lx, lz] = [-1.42, 0.7];
    B.add(cylY(0.2, 0.7, lx, 0.38, lz, 24, 0.22), "#2a7a4a", "gloss"); B.add(cylY(0.23, 0.06, lx, 0.76, lz, 24), "#1e5a36", "gloss");
    B.add(cylY(0.04, 0.05, lx, 0.04, lz, 10), "#3a3e48", "paint");
    // a bike hoop + a generic bicycle leaning on it (along z, by the kerb)
    const hx = -1.45, hz = -0.95;
    B.add(new THREE.TorusGeometry(0.32, 0.022, 10, 32, Math.PI).rotateY(Math.PI / 2).translate(hx, 0.48, hz), "#9aa0aa", "chrome");
    B.add(cylY(0.022, 0.48, hx, 0.24, hz - 0.32, 10), "#9aa0aa", "chrome"); B.add(cylY(0.022, 0.48, hx, 0.24, hz + 0.32, 10), "#9aa0aa", "chrome");
    const bx = hx + 0.12, wr = 0.3, wz0 = hz - 0.45, wz1 = hz + 0.45;
    for (const wz of [wz0, wz1]) { B.add(new THREE.TorusGeometry(wr, 0.022, 8, 36).rotateY(Math.PI / 2).translate(bx, wr + 0.02, wz), "#2a2630", "rubber"); Bn.add(cylX(0.03, 0.05, bx, wr + 0.02, wz, 10), "#cfd4de", "chrome"); }
    const pc: V3 = [bx, wr + 0.08, (wz0 + wz1) / 2 - 0.05], seat: V3 = [bx, 0.82, wz0 + 0.3], head: V3 = [bx, 0.88, wz1 - 0.12];
    for (const [a, b] of [[[bx, wr + 0.02, wz0], pc], [pc, seat], [seat, [bx, wr + 0.02, wz0]], [pc, head], [seat, head], [head, [bx, wr + 0.02, wz1]]] as [V3, V3][]) B.add(rod3(a, b, 0.02, 8), "#e8402a", "gloss");
    B.add(rbox(0.06, 0.03, 0.18, 0.012).translate(bx, 0.85, seat[2]), "#2a2630", "paint");
    B.add(rod3([bx - 0.2, 0.95, head[2]], [bx + 0.2, 0.95, head[2]], 0.016, 8), "#9aa0aa", "chrome");
    B.add(rod3(head, [bx, 0.95, head[2]], 0.016, 8), "#9aa0aa", "chrome");
    // two wooden flower planters: one on the kerb by the camera, one round the corner by the shop's side
    for (const [px, pz, w, d] of [[-1.42, 2.3, 0.4, 0.8], [2.75, -1.45, 0.8, 0.3]] as [number, number, number, number][]) {
      B.add(rbox(w, 0.38, d, 0.02).translate(px, 0.19, pz), "#8a5a32", "paint");
      B.add(rbox(w - 0.06, 0.04, d - 0.06, 0.01).translate(px, 0.37, pz), "#4a3020", "matte");
      const n = Math.round((w * d) / 0.02);
      for (let i = 0; i < n; i++) {
        const u = ((i * 0.618) % 1) - 0.5, v = ((i * 0.381 + 0.17) % 1) - 0.5, fx = px + u * (w - 0.12), fz = pz + v * (d - 0.12), h = 0.08 + 0.1 * ((i * 0.73) % 1);
        Bn.add(sph(0.07, fx, 0.4 + h * 0.5, fz, 1, 0.8, 1, 8), "#3a8a3a", "matte");
        B.add(sph(0.04, fx, 0.42 + h, fz, 1, 0.8, 1, 10), ["#ff5a7a", "#ffd23a", "#ff8a3a", "#f4f0ff"][i % 4], "gloss");
      }
    }
    B.build(R); noInk(Bn.build(R));
    R.traverse((o) => { o.frustumCulled = false; if ((o as THREE.Mesh).isMesh) { o.castShadow = true; o.receiveShadow = true; } });
  }
  update() { /* static */ }
}
