// OWNER: agent b (interior). BRAIN HQ props (WORLD coords; pure functions of (id, t)):
//   THE DELETE PLUNGER (shots 3, 5; DELETE_AT = the cap's top centre): a hazard-striped pedestal on a dark base plate, a
//     yellow-framed red plate with a big white ERASE-KEY pictogram facing the camera (no small text), a chrome collar + rod, a
//     glossy red domed cap with a shine; on filterAt.press the cap squashes (wide + flat, its top drops 2.5 cm) + the rod
//     sinks, the pedestal shivers.
//   THE INBOX EASEL (shots 3, 5; INBOX_AT = its base centre): a wooden drafting easel, a slanted cork board facing the camera,
//     a brass PNEUMATIC SLOT rail across it (little pipes, a pressure gauge); the three BORING-SIGNAL cards (CARD_AT(i) =
//     story cardPoint(i): 0 NOSE, 1 SOCKS, 2 CLOCK TICK) slide UP out of the slot on filterAt.cardIn(i) (only the part above the
//     slot shows: a real slide, never a pop); the red "IGNORED" rubber-stamp mark fades in on filterAt.inked(i) (each a little
//     askew); the NOSE card's mark PEELS on filterAt.peel (curls up off its hinge edge, lifts away + tumbles up-left, fading
//     with inked(0)): props owns the whole peel (fx needs no second flutter card).
//   THE FILM SPLICER BENCH (shot 7; SPLICER_AT = the bench's base centre, top SPLICER_Y): a chunky wooden cutting bench, a long
//     green-enamel film TRACK along x with the film channel at SNIP_AT's height, the brass splicer block in the middle (open
//     brass jaws + a raised guillotine blade arm, all kept below the editor's chin line), two big film REELS on spindles at the
//     back (they turn while the film runs), a TAPE DISPENSER (front-left), a stack of film cans + a grease pencil + a loupe;
//     THE BLACKOUT COUNTER (COUNTER_AT = the digit window's centre, facing +z, tilted back to the camera): a brass odometer
//     housing, six big rolling digit drums (spliceAt.count: each change rolls over 3 frames with odometer carry: 799 -> 800
//     rolls three drums), a shut-eye pictogram plate, a crank.
import * as THREE from "three";
import { HQ, V3, DELETE_L, DELETE_Y, INBOX_L, cardPoint, SPLICER_L, SPLICER_Y, COUNTER_L, TAPE_L, BLACKOUTS, COUNT0, filterAt, FPS } from "./story";
import { Batch, tmat, pmat, cylY, cylZ, sph, rod3 } from "./body_mat";
import { rbox, TAU, wig } from "./body_kit";
import { Dyn } from "./props_tex";
import { NOINK } from "../bridge/ink";
import { cardTex, stampTex, deletePlateTex, hazardTex, drawDrums, shutEyeTex, canLidTex, CARD_W, CARD_H, STAMP_W, STAMP_H, DRUMW, DRUMH } from "./props_art";
import { stripAt } from "./body";

const at = (o: V3, x: number, y: number, z: number): V3 => [o[0] + x, o[1] + y, o[2] + z];
const sm = (x: number) => { const u = Math.max(0, Math.min(1, x)); return u * u * (3 - 2 * u); };
const plane = (w: number, h: number, map: THREE.Texture, glow = 0.4, o: { alphaTest?: number; side?: THREE.Side } = {}) => { const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), tmat(map, "paint", glow, o)); m.frustumCulled = false; m.receiveShadow = true; return m; };

// ===================================================================== DELETE
export class DeleteProp {
  root = new THREE.Group();
  private cap = new THREE.Group(); private rod = new THREE.Group(); private ped = new THREE.Group();
  constructor() {
    const P = at(HQ, DELETE_L[0], 0, DELETE_L[2]), B = new Batch(0.32), TOPY = DELETE_Y - 0.13;   // the dome sits on y TOPY, its top at DELETE_Y
    this.root.position.set(...P);
    // base plate + the pedestal (hazard stripes wrapped round an octagonal column)
    B.add(rbox(0.46, 0.05, 0.46, 0.02).translate(0, 0.025, 0), "#2a2630", "gloss");
    for (const [x, z] of [[-0.18, -0.18], [0.18, -0.18], [-0.18, 0.18], [0.18, 0.18]]) B.add(sph(0.018, x, 0.055, z, 1, 0.5, 1, 10), "#cfd4de", "chrome");
    B.build(this.root);
    const colH = TOPY - 0.1, ht = hazardTex(); ht.repeat.set(1, colH / 0.32);
    const col = new THREE.Mesh(rbox(0.32, colH, 0.3, 0.035), tmat(ht, "gloss", 0.38)); col.position.y = 0.05 + colH / 2; col.castShadow = true; col.receiveShadow = true;
    this.ped.add(col);
    const Bp = new Batch(0.32);
    Bp.add(rbox(0.36, 0.045, 0.34, 0.015).translate(0, TOPY - 0.035, 0), "#2a2630", "gloss");
    Bp.add(cylY(0.13, 0.03, 0, TOPY + 0.0, 0, 32), "#dfe4ee", "chrome");
    Bp.build(this.ped);
    // the pictogram plate on the pedestal's front face (facing +z), framed
    const pl = plane(0.26, 0.195, deletePlateTex(), 0.5); pl.position.set(0, 0.05 + (TOPY - 0.1) * 0.58, 0.152); this.ped.add(pl);
    this.root.add(this.ped);
    // the rod + the cap (squash about the cap's base)
    const Br = new Batch(0.34); Br.add(cylY(0.032, 0.06, 0, 0.03, 0, 16), "#dfe4ee", "chrome"); Br.build(this.rod); this.rod.position.y = TOPY - 0.02; this.root.add(this.rod);
    const Bc = new Batch(0.36);
    Bc.add(new THREE.SphereGeometry(0.15, 40, 20, 0, TAU, 0, Math.PI / 2).scale(1, 0.84, 1), "#ff2620", "gloss");   // the dome: 0.126 high
    Bc.add(cylY(0.152, 0.012, 0, 0.006, 0, 40), "#b8141c", "gloss");
    Bc.add(sph(0.035, -0.05, 0.09, 0.05, 1.2, 0.6, 1, 12), "#ffc0b8", "gloss");   // the shine
    Bc.build(this.cap); this.cap.position.y = TOPY + 0.004; this.root.add(this.cap);
    this.root.traverse((o) => { o.frustumCulled = false; });
  }
  update(id: number, t: number) {
    const F = filterAt(id, t), p = F.press;
    // squash: the dome (0.126 high) flattens 18 % + sinks 0.8 cm: its top drops ~3 cm (the palm stays ON it)
    this.cap.scale.set(1 + 0.16 * p, 1 - 0.18 * p, 1 + 0.16 * p);
    this.cap.position.y = DELETE_Y - 0.13 + 0.004 - 0.008 * p; this.rod.position.y = DELETE_Y - 0.13 - 0.02 - 0.008 * p;
    const tp = t - 169 / FPS, sh = id === 3 ? wig(tp, 40, 0.12) : 0;
    this.ped.position.x = 0.004 * sh; this.ped.scale.y = 1 - 0.01 * Math.abs(sh);
  }
}

// ===================================================================== INBOX + CARDS + STAMPS
const TILT = 0.14;                         // the board leans back (top away from the camera)
const SLOT_Y = 1.215;                      // the pneumatic slot's top edge (cards slide up out of it)
const STAMP_ROT = [-0.13, 0.1, -0.07];
export class InboxProp {
  root = new THREE.Group();
  private cards: { m: THREE.Mesh; c: V3 }[] = [];
  private marks: { g: THREE.Group; m: THREE.Mesh; mat: THREE.MeshPhongMaterial }[] = [];
  constructor() {
    const I = at(HQ, ...INBOX_L), B = new Batch(0.32), c0 = cardPoint(0), zc = c0[2];
    // the drafting easel: two front legs + a back leg (wood), a ledge, the slanted cork board behind the card plane
    for (const sx of [-1, 1]) B.add(rod3([I[0] + sx * 0.36, 0, zc - 0.02], [I[0] + sx * 0.3, 1.72, zc - 0.03 - 0.24], 0.022, 8), "#a86a34", "gloss");
    B.add(rod3([I[0], 0, zc - 0.55], [I[0], 1.5, zc - 0.07], 0.02, 8), "#8a5428", "gloss");
    const board = new THREE.Group(), Bb = new Batch(0.3);
    Bb.add(rbox(0.82, 0.6, 0.03, 0.012).translate(0, 0, -0.035), "#c98a52", "paint");      // the frame
    Bb.add(rbox(0.76, 0.54, 0.01, 0.004).translate(0, 0, -0.018), "#d8a878", "matte");       // cork
    for (let k = 0; k < 40; k++) { const hx = Math.sin(k * 12.9898) * 43758.5453, hy = Math.sin(k * 78.233) * 43758.5453; Bb.add(sph(0.005, -0.35 + 0.7 * (hx - Math.floor(hx)), -0.24 + 0.48 * (hy - Math.floor(hy)), -0.013, 1, 1, 0.3, 6), "#b88a5a", "matte"); }
    // the pneumatic slot: a brass rail across the board under the cards, two little pipes + a pressure gauge on the left
    const sy = SLOT_Y - c0[1];
    Bb.add(rbox(0.78, 0.07, 0.07, 0.025).translate(0, sy - 0.035, 0.012), "#e2b04a", "brass");
    Bb.add(rbox(0.74, 0.012, 0.03, 0.004).translate(0, sy + 0.0, 0.005), "#241726", "gloss");   // the slot mouth (dark)
    for (const x of [-0.27, 0.27]) Bb.add(cylY(0.016, 0.26, x, sy - 0.2, 0.01, 10), "#cfa040", "brass");
    Bb.add(cylZ(0.045, 0.03, -0.43, sy - 0.03, 0.03, 20), "#dfe4ee", "chrome");
    Bb.add(cylZ(0.036, 0.004, -0.43, sy - 0.03, 0.046, 20), "#fffaf0", "paint");
    Bb.add(rod3([-0.43, sy - 0.03, 0.05], [-0.415, sy - 0.0, 0.05], 0.004, 4), "#e8242c", "gloss");
    Bb.build(board);
    board.position.set(I[0], c0[1], zc); board.rotation.x = -TILT; this.root.add(board);
    B.build(this.root);
    // the cards (dynamic geometry: only the part above the slot shows while sliding) + their stamp marks
    const stx = stampTex();
    for (let i = 0; i < 3; i++) {
      const c = cardPoint(i), g = new THREE.PlaneGeometry(CARD_W, CARD_H);
      const m = new THREE.Mesh(g, tmat(cardTex(i), "paint", 0.42, { alphaTest: 0.5 })); m.frustumCulled = false; m.castShadow = true; m.receiveShadow = true;
      this.root.add(m); this.cards.push({ m, c });
      const mat = new THREE.MeshPhongMaterial({ map: stx, transparent: true, depthWrite: false, emissive: new THREE.Color(0.35, 0.35, 0.35), emissiveMap: stx, shininess: 20, side: THREE.DoubleSide });
      const mk = new THREE.Mesh(new THREE.PlaneGeometry(STAMP_W, STAMP_H).translate(STAMP_W / 2, 0, 0), mat); mk.layers.set(NOINK); mk.renderOrder = 4; mk.frustumCulled = false;
      const grp = new THREE.Group(); grp.add(mk); this.root.add(grp); this.marks.push({ g: grp, m: mk, mat });
    }
    this.root.traverse((o) => { o.frustumCulled = false; });
  }
  update(id: number, t: number) {
    const F = filterAt(id, t), q = new THREE.Quaternion().setFromEuler(new THREE.Euler(-TILT, 0, 0));
    const up = new THREE.Vector3(0, 1, 0).applyQuaternion(q), nrm = new THREE.Vector3(0, 0, 1).applyQuaternion(q);
    this.cards.forEach(({ m, c }, i) => {
      const k = F.cardIn(i);
      m.visible = k > 0.002;
      if (!m.visible) { this.marks[i].g.visible = false; return; }
      // slide: the card's top travels from the slot up to its final top; clip it at the slot
      const top1 = c[1] + CARD_H / 2, slot = SLOT_Y, top = slot + (top1 - slot) * k, bot = Math.max(slot, top - CARD_H), vis = top - bot;
      const P = m.geometry.getAttribute("position") as THREE.BufferAttribute, UV = m.geometry.getAttribute("uv") as THREE.BufferAttribute;
      // PlaneGeometry vertex order: (−,+), (+,+), (−,−), (+,−)
      const vb = (vis / CARD_H);
      const ys = [CARD_H / 2, CARD_H / 2, CARD_H / 2 - vis, CARD_H / 2 - vis];
      for (let j = 0; j < 4; j++) { P.setY(j, ys[j]); UV.setY(j, j < 2 ? 1 : 1 - vb); }
      P.needsUpdate = true; UV.needsUpdate = true; m.geometry.computeBoundingSphere();
      // the card's own frame: centred where its top is, on the tilted board plane
      const cy = top - CARD_H / 2, dy = cy - c[1];
      m.position.set(c[0], c[1], c[2]).addScaledVector(up, dy / Math.max(0.5, up.y)).addScaledVector(nrm, 0.004 * i);
      m.quaternion.copy(q);
      // the IGNORED mark
      const mk = this.marks[i], ink = F.inked(i), peel = i === 0 ? F.peel : 0;
      mk.g.visible = ink > 0.01 && k > 0.98;
      if (!mk.g.visible) return;
      mk.mat.opacity = Math.min(1, ink * 1.15);
      // hinge on the mark's left edge (local x = 0); the peel curls it up about that edge, then it lifts away + tumbles
      const rot = STAMP_ROT[i], hx = -STAMP_W / 2, lift = sm((peel - 0.35) / 0.65);
      mk.g.position.copy(m.position).addScaledVector(nrm, 0.004 + 0.002 * i);
      mk.g.quaternion.copy(q);
      mk.g.rotateZ(rot); mk.g.translateX(hx * Math.cos(0)); mk.g.translateY(-0.02);
      mk.g.rotateY(-1.35 * sm(peel / 0.45));
      if (lift > 0) { mk.g.position.add(new THREE.Vector3(-0.16 * lift, 0.32 * lift * lift + 0.05 * lift, 0.1 * lift)); mk.g.rotateX(2.2 * lift); mk.g.rotateZ(1.1 * lift); }
    });
  }
}

// ===================================================================== SPLICER BENCH + BLACKOUT COUNTER (shot 7)
export class SplicerProp {
  root = new THREE.Group();
  private reels: THREE.Group[] = [];
  private drums = new Dyn(DRUMW, DRUMH);
  constructor() {
    const S = at(HQ, ...SPLICER_L), T = SPLICER_Y, B = new Batch(0.3), x0 = S[0], z0 = S[2];
    // ---- the bench: a thick maple top with a brass edge, a green-felt work mat, drawers, sturdy legs on castors ----
    B.add(rbox(2.0, 0.07, 0.66, 0.02).translate(x0, T - 0.035, z0), "#d8a060", "gloss");
    B.add(rbox(2.02, 0.016, 0.03, 0.006).translate(x0, T - 0.05, z0 + 0.33), "#e2b04a", "brass");
    B.add(rbox(1.9, 0.38, 0.06, 0.02).translate(x0, T - 0.26, z0 + 0.28), "#8a4e28", "paint");
    for (const dx of [-0.6, 0, 0.6]) { B.add(rbox(0.5, 0.26, 0.02, 0.01).translate(x0 + dx, T - 0.26, z0 + 0.315), "#a86234", "gloss"); B.add(rbox(0.12, 0.025, 0.03, 0.01).translate(x0 + dx, T - 0.2, z0 + 0.33), "#e2b04a", "brass"); }
    for (const sx of [-1, 1]) for (const sz of [-1, 1]) { B.add(rbox(0.07, T - 0.13, 0.07, 0.015).translate(x0 + sx * 0.92, (T - 0.13) / 2 + 0.06, z0 + sz * 0.27), "#7a4422", "paint"); B.add(sph(0.035, x0 + sx * 0.92, 0.035, z0 + sz * 0.27, 1, 1, 1, 12), "#2a2630", "gloss"); }
    B.add(rbox(1.84, 0.03, 0.56, 0.01).translate(x0, 0.2, z0), "#7a4422", "paint");   // the lower shelf
    // film cans stacked on the shelf + one on the bench (front-left)
    const lid = (x: number, y: number, z: number, r: number, c: string) => { B.add(cylY(r, 0.06, x, y + 0.03, z, 30), "#b8bec8", "chrome"); const l = plane(r * 1.9, r * 1.9, canLidTex(c), 0.35); l.rotation.x = -Math.PI / 2; l.position.set(x, y + 0.0605, z); this.root.add(l); };
    lid(x0 - 0.55, 0.215, z0 + 0.05, 0.17, "#e8242c"); lid(x0 - 0.55, 0.275, z0 + 0.05, 0.16, "#3a8ae8"); lid(x0 - 0.5, 0.335, z0 + 0.04, 0.15, "#ffcc1e");
    lid(x0 + 0.5, 0.215, z0, 0.17, "#58c27a"); lid(x0 + 0.52, 0.275, z0 - 0.01, 0.16, "#ff8ab0");
    lid(x0 - 0.8, T, z0 + 0.22, 0.1, "#ff8ab0");   // (QA2) by the counter's post, clear of it
    // ---- the film track along x (green enamel), the channel at SNIP_AT's height (film rests 2 mm above y T + 0.058) ----
    const ty = T + 0.058, tz = z0;
    B.add(rbox(1.72, ty - T - 0.004, 0.13, 0.012).translate(x0, T + (ty - T - 0.004) / 2, tz), "#2f7f6a", "gloss");
    for (const sz of [-1, 1]) B.add(rbox(1.72, 0.014, 0.012, 0.004).translate(x0, ty + 0.002, tz + sz * 0.05), "#e2b04a", "brass");
    for (let k = 0; k < 12; k++) { const x = x0 - 0.8 + k * 0.145; if (Math.abs(x - x0) < 0.16) continue; B.add(cylZ(0.006, 0.006, x, T + 0.03, tz + 0.066, 8), "#f2d27a", "brass"); }
    // the splicer block in the middle: a brass bed, open jaws (lids hinged at the back, tilted up), the guillotine arm (raised, low)
    B.add(rbox(0.3, 0.02, 0.17, 0.008).translate(x0, ty - 0.012, tz), "#d9a63a", "brass");
    for (const sx of [-1, 1]) {
      const lidG = rbox(0.11, 0.012, 0.11, 0.006); lidG.translate(0, 0, 0.055); lidG.rotateX(-1.25); lidG.translate(x0 + sx * 0.085, ty + 0.012, tz - 0.06);
      B.add(lidG, "#e2b04a", "brass");
      B.add(cylX0(0.009, 0.11, x0 + sx * 0.085, ty + 0.01, tz - 0.065), "#cfd4de", "chrome");
      B.add(sph(0.016, x0 + sx * 0.085, ty + 0.09, tz - 0.035, 1, 1, 1, 10), "#2a2630", "gloss");
    }
    // the guillotine blade arm: hinged at the back-right of the block, folded BACK (clear of the cut point + the scissors)
    const bx = x0 + 0.13;
    B.add(rbox(0.04, 0.05, 0.03, 0.008).translate(bx, ty + 0.02, tz - 0.085), "#2a2630", "gloss");
    B.add(rod3([bx, ty + 0.04, tz - 0.085], [bx, ty + 0.055, tz - 0.22], 0.01, 8), "#cfd4de", "chrome");
    B.add(rbox(0.012, 0.025, 0.12, 0.004).translate(bx, ty + 0.05, tz - 0.15), "#eef2f8", "chrome");
    B.add(sph(0.02, bx, ty + 0.06, tz - 0.23, 1, 1, 1.3, 12), "#e8242c", "gloss");
    // ---- the TAPE DISPENSER (front-left of the jaws): a heavy red body, a clear tape roll, a toothed blade ----
    const dx = HQ[0] + TAPE_L[0], dz = HQ[2] + TAPE_L[2];   // (QA2 A#3) moved screen-right, by his taping hand
    B.add(rbox(0.16, 0.06, 0.09, 0.03).translate(dx, T + 0.03, dz), "#e8242c", "gloss");
    B.add(cylZ(0.045, 0.03, dx - 0.015, T + 0.075, dz, 24), "#fff0b8", "gloss");
    B.add(cylZ(0.022, 0.032, dx - 0.015, T + 0.075, dz, 16), "#b8a070", "paint");
    B.add(rbox(0.03, 0.03, 0.08, 0.006).translate(dx + 0.07, T + 0.075, dz), "#cfd4de", "chrome");
    // a grease pencil + a loupe (front-right of the jaws, clear of the counter)
    B.add(rod3([x0 + 0.52, T + 0.008, z0 + 0.24], [x0 + 0.66, T + 0.008, z0 + 0.19], 0.008, 8), "#e8242c", "paint");
    B.add(cylY(0.03, 0.035, x0 - 0.15, T + 0.018, z0 + 0.24, 20), "#2a2630", "gloss");
    // ---- the two big reels at the back (on spindle posts), they turn while the film runs ----
    for (const sx of [-1, 1]) {
      const rx = x0 + sx * 0.62, rz = z0 - 0.25;
      B.add(cylY(0.02, 0.22, rx, T + 0.11, rz, 10), "#cfd4de", "chrome");
      const reel = new THREE.Group(), Bq = new Batch(0.3);
      Bq.add(new THREE.CylinderGeometry(0.2, 0.2, 0.008, 40).rotateX(Math.PI / 2).translate(0, 0, -0.028), "#b8bec8", "chrome");
      Bq.add(new THREE.CylinderGeometry(0.2, 0.2, 0.008, 40).rotateX(Math.PI / 2).translate(0, 0, 0.028), "#b8bec8", "chrome");
      Bq.add(new THREE.CylinderGeometry(0.15, 0.15, 0.05, 36).rotateX(Math.PI / 2), "#2a1e22", "gloss");
      Bq.add(new THREE.CylinderGeometry(0.03, 0.03, 0.07, 16).rotateX(Math.PI / 2), "#e2b04a", "brass");
      Bq.build(reel);
      // spokes cut-outs read through dark holes on both flanges
      for (const z of [-0.033, 0.033]) for (let k = 0; k < 3; k++) { const a = (k / 3) * TAU; const h = new THREE.Mesh(new THREE.CircleGeometry(0.045, 20), pmat("matte")); h.geometry.setAttribute("color", new THREE.Float32BufferAttribute(new Array(h.geometry.getAttribute("position").count * 3).fill(0.12), 3)); h.position.set(Math.cos(a) * 0.1, Math.sin(a) * 0.1, z); if (z < 0) h.rotation.y = Math.PI; reel.add(h); }
      reel.position.set(rx, T + 0.25, rz); reel.rotation.y = sx * 0.25; this.root.add(reel); this.reels.push(reel);
    }
    // ---- THE BLACKOUT COUNTER (face centre = COUNTER_AT, facing the camera) ----
    // (QA2 A#2) screen-left at the bench front on a short post (its digits ABOVE his arm line, in front of his arm plane), four BIG
    // drums (the last four digits of the count: the digits ~3.5 % of the frame height), the shut-eye plate on top
    const C = at(HQ, ...COUNTER_L), cnt = new THREE.Group(), Bc = new Batch(0.34), lean = 0.06, WW = 0.56, WH = WW * (DRUMH / DRUMW);
    cnt.position.set(...C); cnt.rotation.x = -lean; this.root.add(cnt);
    Bc.add(rbox(WW + 0.08, WH + 0.2, 0.1, 0.03).translate(0, 0.05, -0.05), "#d9a63a", "brass");
    Bc.add(rbox(WW + 0.03, WH + 0.03, 0.02, 0.01).translate(0, 0, -0.002), "#241726", "gloss");      // the window frame (dark)
    for (const [x, y] of [[-(WW / 2 + 0.01), WH / 2 + 0.12], [WW / 2 + 0.01, WH / 2 + 0.12], [-(WW / 2 + 0.01), -WH / 2 - 0.035], [WW / 2 + 0.01, -WH / 2 - 0.035]]) Bc.add(sph(0.012, x, y, 0.002, 1, 1, 0.6, 8), "#f2d27a", "brass");
    Bc.add(cylX0(0.012, 0.06, -(WW / 2 + 0.07), -0.02, -0.05), "#cfd4de", "chrome"); Bc.add(rod3([-(WW / 2 + 0.1), -0.02, -0.05], [-(WW / 2 + 0.1), 0.06, -0.03], 0.01, 8), "#cfd4de", "chrome"); Bc.add(sph(0.02, -(WW / 2 + 0.1), 0.07, -0.03, 1, 1.3, 1, 10), "#e8242c", "gloss");
    Bc.build(cnt);
    // the post + a heavy round foot on the bench top
    const yb = C[1] - WH / 2 - 0.05, Bf = new Batch(0.3);
    Bf.add(cylY(0.022, yb - T, C[0], (yb + T) / 2, C[2] - 0.05, 12), "#cfd4de", "chrome");
    Bf.add(cylY(0.09, 0.03, C[0], T + 0.015, C[2] - 0.05, 24), "#7a5a2a", "gloss");
    Bf.build(this.root);
    const win = new THREE.Mesh(new THREE.PlaneGeometry(WW, WH), new THREE.MeshBasicMaterial({ map: this.drums.tex, toneMapped: false, fog: false })); win.position.set(0, 0, 0.009); cnt.add(win);
    const gl = new THREE.Mesh(new THREE.PlaneGeometry(WW, WH * 0.6), new THREE.MeshBasicMaterial({ color: "#ffffff", transparent: true, opacity: 0.08, depthWrite: false })); gl.position.set(0, 0.0, 0.013); gl.layers.set(NOINK); cnt.add(gl);
    const pl = plane(0.24, 0.09, shutEyeTex(), 0.4); pl.position.set(0, WH / 2 + 0.08, 0.002); cnt.add(pl);
    B.build(this.root);
    this.root.traverse((o) => { o.frustumCulled = false; });
  }
  update(_id: number, _t: number, f: number) {
    const st = stripAt(7, f);
    this.reels.forEach((r, i) => { r.rotation.z = (i ? -1 : 1) * st.run * 0.05; });
    // the counter: COUNT0 + the blackouts so far, each rolls over 3 frames from the blackout's first frame (odometer carry)
    let v = COUNT0;
    for (const [a] of BLACKOUTS) v += sm((f - a + 1) / 3);
    // (QA2 B#19) the mad-barber run: the counter RACES (+1 every 2 frames, each digit rolling) on top of the blackout ticks
    v += Math.max(0, Math.min(15, (f - 756) / 2));
    const key = v.toFixed(3);
    this.drums.set(key, (g) => drawDrums(g, v));
  }
}
const cylX0 = (r: number, h: number, x: number, y: number, z: number) => { const g = new THREE.CylinderGeometry(r, r, h, 12); g.rotateZ(Math.PI / 2); g.translate(x, y, z); return g; };
