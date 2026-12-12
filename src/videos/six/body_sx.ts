// OWNER: agent b (interior). The builders of "Foot Six"'s gag machines (body.ts holds the contracts + the Body class):
//   buildChair(s)  the chunky wooden kitchen chair (BEAN's, and the marionette's tiny one at s = MARI_SC)
//   Blind          THE ROLLER BLIND: the exposed roller + spoked end cap (spins), the glowing mustard fabric, the bottom bar + hem, the cord,
//                  the brass pull ring
//   Rig            THE PUPPET RIG: the stage (curtains, footlights, the tiny chair), the R / L control bars + tag discs, the strings, THE
//                  PADLOCK
import * as THREE from "three";
import { ctex } from "../bridge/paint";
import { NOINK } from "../bridge/ink";
import { twoTone } from "../bridge/shade";
import {
  V3, SX_PAL, CHAIR_SEAT_H, CHAIR_W, CHAIR_D, CHAIR_BACK_H, WIN_C, WIN_W, BLIND_TOP, BLIND_X, BRAIN, STAGE_L, STAGE_W, STAGE_D, STAGE_H,
  MARI_L, MARI_SC, BAR_W, TAG_D, clamp01,
} from "./story";
import { Batch, cylY, cylX, cylZ, sph, boxG, torusZ, rod3 } from "./body_mat";
import { rbox, at as place } from "./body_kit";

const INK = "#241726";
const FONT = "'Arial Black', 'Inter Display', Inter, 'Liberation Sans', 'DejaVu Sans', sans-serif";
/** the tag disc's centre distance beyond the bar's outer end (m) */
export const TAG_OUT = 0.16;

// ======================================================================= THE CHAIR
/** the chair at scale s, its footprint centre at the group origin, facing +z (the back toward -z) */
export const buildChair = (s: number) => {
  const g = new THREE.Group(), B = new Batch(0.12);
  const W = CHAIR_W, D = CHAIR_D, H = CHAIR_SEAT_H, BH = CHAIR_BACK_H, lx = W / 2 - 0.04, lz = D / 2 - 0.04;
  const wood = SX_PAL.chair, dk = SX_PAL.chairDk;
  B.add(place(rbox(W, 0.045, D, 0.014), 0, H - 0.0225, 0), wood);                                   // the seat slab (its side edges = the grips)
  B.add(place(rbox(W - 0.09, 0.034, D - 0.1, 0.016), 0, H + 0.012, -0.005), SX_PAL.cushion, "matte"); // the inset red cushion
  B.add(place(rbox(W - 0.16, 0.006, D - 0.18, 0.003), 0, H + 0.03, -0.005), "#f0606a", "matte");      // its piping highlight
  for (const x of [-lx, lx]) for (const z of [-lz, lz]) {
    B.add(cylY(0.02, H - 0.045, x, (H - 0.045) / 2, z, 12, 0.025), dk);                             // the turned legs
    B.add(sph(0.03, x, H * 0.55, z, 1, 0.6, 1, 12), wood);
    B.add(cylY(0.027, 0.03, x, 0.015, z, 12), "#4a2a14");                                           // the feet
  }
  for (const x of [-lx, lx]) B.add(rod3([x, 0.15, -lz], [x, 0.15, lz], 0.011), dk);                 // the side stretchers
  B.add(rod3([-lx, 0.22, lz], [lx, 0.22, lz], 0.011), dk); B.add(rod3([-lx, 0.12, -lz], [lx, 0.12, -lz], 0.011), dk);
  for (const x of [-lx, lx]) B.add(cylY(0.022, BH - H, x, H + (BH - H) / 2, -lz, 12, 0.019), wood);  // the back posts
  for (const x of [-lx, lx]) B.add(sph(0.028, x, BH + 0.005, -lz, 1, 1, 1, 12), dk);
  B.add(place(rbox(W + 0.01, 0.085, 0.035, 0.014), 0, BH - 0.05, -lz), wood);                      // the top rail
  B.add(place(rbox(W - 0.04, 0.03, 0.026, 0.01), 0, H + 0.14, -lz), wood);                          // the low rail
  for (let i = 0; i < 4; i++) { const x = -lx + (2 * lx * (i + 1)) / 5; B.add(cylY(0.0105, BH - H - 0.2, x, H + 0.15 + (BH - H - 0.2) / 2, -lz, 10), dk); }
  B.build(g);
  g.scale.setScalar(s);
  return g;
};

// ======================================================================= THE ROLLER BLIND
const fabricTex = () => ctex("sx_blindfab", 256, 512, (g, r) => {
  g.fillStyle = SX_PAL.blind; g.fillRect(0, 0, 256, 512);
  for (let x = 0; x < 256; x += 4) { g.fillStyle = `rgba(255,240,190,${0.05 + 0.06 * r()})`; g.fillRect(x, 0, 2, 512); }
  for (let y = 0; y < 512; y += 6) { g.fillStyle = `rgba(150,90,20,${0.03 + 0.04 * r()})`; g.fillRect(0, y, 256, 2); }
  for (let y = 0; y < 512; y += 128) { g.fillStyle = "rgba(190,120,30,0.18)"; g.fillRect(0, y, 256, 5); }
});
const capTex = () => ctex("sx_rollcap", 256, 256, (g) => {
  g.fillStyle = INK; g.beginPath(); g.arc(128, 128, 126, 0, Math.PI * 2); g.fill();
  g.fillStyle = "#f6efe4"; g.beginPath(); g.arc(128, 128, 112, 0, Math.PI * 2); g.fill();
  g.fillStyle = "#e0403a";
  for (let i = 0; i < 4; i++) { g.save(); g.translate(128, 128); g.rotate((i * Math.PI) / 2); g.beginPath(); g.moveTo(0, 0); g.arc(0, 0, 104, -0.32, 0.32); g.closePath(); g.fill(); g.restore(); }
  g.fillStyle = INK; g.beginPath(); g.arc(128, 128, 22, 0, Math.PI * 2); g.fill();
});
type BlindState = { down: number; bar: number; ring: V3; spin: number; cord: V3; swing: number };
export class Blind {
  root = new THREE.Group();
  private roller: THREE.Mesh; private cap: THREE.Mesh; private fabric: THREE.Mesh; private fabMap: THREE.Texture; private bar = new THREE.Group();
  private cord: THREE.Mesh; private ring = new THREE.Group();
  private rollY = BLIND_TOP - 0.035; private z0 = WIN_C[2]; private zf = WIN_C[2] + WIN_W / 2;
  constructor() {
    const r = this.root, B = new Batch(0.1);
    for (const z of [WIN_C[2] - WIN_W / 2 - 0.005, this.zf + 0.005]) B.add(place(rbox(0.07, 0.1, 0.03, 0.01), BLIND_X + 0.012, this.rollY, z), SX_PAL.skirting); // the brackets
    B.build(r);
    this.roller = new THREE.Mesh(cylZ(1, WIN_W * 0.98, 0, 0, 0, 24), twoTone(new THREE.MeshLambertMaterial({ color: SX_PAL.blindDk })));
    this.roller.position.set(BLIND_X, this.rollY, this.z0); r.add(this.roller);
    this.cap = new THREE.Mesh(new THREE.CircleGeometry(1, 32), new THREE.MeshLambertMaterial({ map: capTex(), emissive: "#ffffff", emissiveIntensity: 0.25, emissiveMap: capTex() }));
    this.cap.position.set(BLIND_X, this.rollY, this.zf + 0.024); r.add(this.cap);
    this.fabMap = fabricTex().clone(); this.fabMap.needsUpdate = true; this.fabMap.wrapS = this.fabMap.wrapT = THREE.RepeatWrapping;
    const fm = twoTone(new THREE.MeshLambertMaterial({ map: this.fabMap, emissive: new THREE.Color(SX_PAL.blind).multiplyScalar(0.55), emissiveMap: this.fabMap, side: THREE.DoubleSide }));
    const pg = new THREE.PlaneGeometry(WIN_W * 0.95, 1); pg.rotateY(-Math.PI / 2); pg.translate(0, -0.5, 0);
    this.fabric = new THREE.Mesh(pg, fm); this.fabric.position.set(BLIND_X - 0.004, this.rollY, this.z0); this.fabric.receiveShadow = true; r.add(this.fabric);
    const Bb = new Batch(0.12);
    Bb.add(cylZ(0.017, WIN_W * 0.98, 0, 0, 0, 16), SX_PAL.chairDk);                                  // the weighted bottom bar
    Bb.add(boxG(0.008, 0.05, WIN_W * 0.95, -0.003, 0.03, 0), SX_PAL.blindDk, "matte");                // the hem band
    for (const z of [-WIN_W * 0.49, WIN_W * 0.49]) Bb.add(sph(0.02, 0, 0, z, 1, 1, 1, 12), SX_PAL.ring, "brass");
    Bb.build(this.bar); r.add(this.bar);
    this.cord = new THREE.Mesh(cylY(0.0035, 1, 0, 0.5, 0, 6), twoTone(new THREE.MeshLambertMaterial({ color: "#f4ead8" })));
    r.add(this.cord);
    const Br = new Batch(0.2);
    Br.add(torusZ(0.042, 0.0095, 0, 0, 0, 40, 12), SX_PAL.ring, "brass");                            // THE PULL RING (0.1 m across)
    Br.add(cylY(0.011, 0.03, 0, 0.055, 0, 10), SX_PAL.ring, "brass");                                // its little crimp
    Br.build(this.ring); this.ring.rotation.y = -0.35; r.add(this.ring);
    r.traverse((m) => { m.frustumCulled = false; if ((m as THREE.Mesh).isMesh) (m as THREE.Mesh).castShadow = true; });
  }
  update(S: BlindState) {
    const roll = clamp01(1 - S.down / 0.56), rr = 0.026 + 0.02 * roll;
    this.roller.scale.set(rr, rr, 1); this.roller.rotation.z = S.spin; this.cap.scale.setScalar(rr + 0.004); this.cap.rotation.z = S.spin;
    const top = this.rollY - rr * 0.5, hgt = Math.max(0.01, top - S.bar);
    this.fabric.position.y = top; this.fabric.scale.y = hgt; this.fabMap.repeat.set(1, hgt / 0.55); 
    this.bar.position.set(BLIND_X, S.bar, this.z0);
    const c = S.cord, rt: V3 = [S.ring[0], S.ring[1] + 0.05 * Math.cos(S.swing), S.ring[2] - 0.05 * Math.sin(S.swing)];
    const L = Math.hypot(rt[1] - c[1], rt[2] - c[2]);
    this.cord.position.set(...rt); this.cord.scale.set(1, Math.max(0.001, L), 1); this.cord.rotation.set(-S.swing, 0, 0);
    this.ring.position.set(...S.ring); this.ring.rotation.x = -S.swing;
  }
}

// ======================================================================= THE PUPPET RIG
const stageFrontTex = () => ctex("sx_stagefront", 1024, 448, (g) => {
  const gr = g.createLinearGradient(0, 0, 0, 448); gr.addColorStop(0, SX_PAL.stage); gr.addColorStop(1, SX_PAL.stageDk);
  g.fillStyle = gr; g.fillRect(0, 0, 1024, 448);
  g.strokeStyle = "#f0c050"; g.lineWidth = 14; g.strokeRect(24, 24, 976, 400);
  const star = (x: number, y: number, R: number) => { g.beginPath(); for (let i = 0; i < 10; i++) { const a = -Math.PI / 2 + (i * Math.PI) / 5, rr = i % 2 ? R * 0.45 : R; g.lineTo(x + rr * Math.cos(a), y + rr * Math.sin(a)); } g.closePath(); g.fillStyle = "#ffd860"; g.fill(); g.lineWidth = 5; g.strokeStyle = INK; g.stroke(); };
  [[150, 140, 38], [330, 300, 26], [520, 170, 44], [700, 310, 28], [870, 150, 36], [240, 330, 18], [800, 250, 16]].forEach(([x, y, R]) => star(x, y, R));
  g.fillStyle = "#ffe8a0"; g.beginPath(); g.arc(430, 300, 40, 0, Math.PI * 2); g.fill(); g.fillStyle = SX_PAL.stage; g.beginPath(); g.arc(450, 288, 36, 0, Math.PI * 2); g.fill();
});
const curtainTex = () => ctex("sx_velvet", 256, 512, (g) => {
  for (let x = 0; x < 256; x++) { const k = 0.5 + 0.5 * Math.cos((x / 256) * Math.PI * 6); g.fillStyle = `rgb(${Math.round(150 + 80 * k)},${Math.round(30 + 25 * k)},${Math.round(45 + 20 * k)})`; g.fillRect(x, 0, 1, 512); }
  g.fillStyle = "#f0c050"; g.fillRect(0, 470, 256, 18);
});
const tagTex = (ch: "R" | "L") => ctex(`sx_tag_${ch}`, 512, 512, (g) => {
  g.fillStyle = INK; g.beginPath(); g.arc(256, 256, 254, 0, Math.PI * 2); g.fill();
  g.fillStyle = "#ffffff"; g.beginPath(); g.arc(256, 256, 238, 0, Math.PI * 2); g.fill();
  g.fillStyle = ch === "R" ? SX_PAL.barR : SX_PAL.barL; g.beginPath(); g.arc(256, 256, 222, 0, Math.PI * 2); g.fill();
  g.font = `900 420px ${FONT}`; g.textAlign = "center"; g.textBaseline = "alphabetic";
  const m = g.measureText(ch), asc = m.actualBoundingBoxAscent || 300, y = 256 + asc / 2;
  g.lineJoin = "round"; g.lineWidth = 46; g.strokeStyle = INK; g.strokeText(ch, 256, y);
  g.fillStyle = "#ffffff"; g.fillText(ch, 256, y);
});
type Bar = { C: V3; ang: number; hand: V3; foot: V3 };
type Mari = { handR: V3; footR: V3; handL: V3; footL: V3 };
type Lock = { C: V3; shut: number; glint: number; pop: number; ang: number };
export class Rig {
  root = new THREE.Group();
  private bars: Record<"R" | "L", THREE.Group> = { R: new THREE.Group(), L: new THREE.Group() };
  private tags: Record<"R" | "L", THREE.Group> = { R: new THREE.Group(), L: new THREE.Group() };
  private strings: { m: THREE.Mesh; mat: THREE.MeshBasicMaterial }[] = [];
  private lock = new THREE.Group(); private shackle = new THREE.Group(); private lockGlow: THREE.MeshBasicMaterial;
  constructor() {
    const r = this.root, st = new THREE.Group(); st.position.set(...BRAIN); r.add(st);
    // ---- THE STAGE ----
    const z0 = STAGE_L[2], zc = z0 - STAGE_D / 2, B = new Batch(0.16);
    B.add(place(rbox(STAGE_W, STAGE_H - 0.06, STAGE_D, 0.02), 0, 0.03 + (STAGE_H - 0.06) / 2, zc), SX_PAL.stage);
    B.add(place(rbox(STAGE_W + 0.04, 0.05, STAGE_D + 0.04, 0.012), 0, STAGE_H - 0.025, zc), SX_PAL.woodDk);  // the boards' lip
    B.add(place(rbox(STAGE_W + 0.02, 0.06, STAGE_D + 0.02, 0.012), 0, 0.03, zc), SX_PAL.stageDk);         // the plinth
    B.add(boxG(STAGE_W - 0.02, 0.006, STAGE_D - 0.02, 0, STAGE_H + 0.001, zc), SX_PAL.wood, "matte");      // the boards
    for (let i = -2; i <= 2; i++) B.add(boxG(0.004, 0.003, STAGE_D - 0.02, i * 0.24, STAGE_H + 0.005, zc), SX_PAL.woodDk, "matte");
    // the curtain posts + ball tops
    for (const sx of [-1, 1]) { const x = sx * (STAGE_W / 2 - 0.03); B.add(cylY(0.016, 0.86, x, STAGE_H + 0.43, z0 - 0.06, 12), SX_PAL.woodDk); B.add(sph(0.03, x, STAGE_H + 0.88, z0 - 0.06, 1, 1, 1, 12), "#f0c050", "brass"); }
    // the footlights: little brass sockets + hoods along the front edge
    for (let i = 0; i < 7; i++) { const x = -0.48 + i * 0.16; B.add(cylY(0.018, 0.02, x, STAGE_H + 0.01, z0 - 0.04, 10), "#c89a3a", "brass"); B.add(place(new THREE.CylinderGeometry(0.036, 0.036, 0.05, 14, 1, true, Math.PI * 0.5, Math.PI), x, STAGE_H + 0.035, z0 - 0.055, Math.PI / 2, 0, 0), SX_PAL.stageDk); }
    B.build(st);
    const front = new THREE.Mesh(new THREE.PlaneGeometry(STAGE_W - 0.04, STAGE_H - 0.1), new THREE.MeshLambertMaterial({ map: stageFrontTex(), emissive: "#ffffff", emissiveIntensity: 0.12, emissiveMap: stageFrontTex() }));
    front.position.set(0, 0.03 + (STAGE_H - 0.06) / 2, z0 + 0.003); front.receiveShadow = true; st.add(front);
    const bulbM = new THREE.MeshBasicMaterial({ color: new THREE.Color(2.4, 1.9, 1.1), toneMapped: false });
    for (let i = 0; i < 7; i++) { const b = new THREE.Mesh(new THREE.SphereGeometry(0.022, 14, 10), bulbM); b.position.set(-0.48 + i * 0.16, STAGE_H + 0.035, z0 - 0.04); st.add(b); }
    // the red velvet side curtains (gathered folds, a gold tie-back)
    const cm = twoTone(new THREE.MeshLambertMaterial({ map: curtainTex(), side: THREE.DoubleSide, emissive: "#a02030", emissiveIntensity: 0.25 }));
    for (const sx of [-1, 1]) {
      const cg = new THREE.PlaneGeometry(0.2, 0.84, 20, 12), p = cg.getAttribute("position");
      for (let i = 0; i < p.count; i++) {
        const x = p.getX(i), y = p.getY(i), v = (y + 0.42) / 0.84, pinch = 1 - 0.55 * Math.exp(-Math.pow((v - 0.3) / 0.12, 2));
        p.setX(i, x * pinch - sx * 0.1 * (1 - pinch)); p.setZ(i, 0.018 * Math.sin(x * 70) * pinch);
      }
      cg.computeVertexNormals();
      const c = new THREE.Mesh(cg, cm); c.position.set(sx * (STAGE_W / 2 - 0.13), STAGE_H + 0.42, z0 - 0.07); c.castShadow = true; st.add(c);
      const tie = new THREE.Mesh(new THREE.TorusGeometry(0.035, 0.009, 8, 20), twoTone(new THREE.MeshPhongMaterial({ color: "#f0c050", shininess: 80 })));
      tie.position.set(sx * (STAGE_W / 2 - 0.13) - sx * 0.035, STAGE_H + 0.25, z0 - 0.06); tie.scale.set(1, 1.4, 1); st.add(tie);
    }
    // the marionette's tiny chair
    const tc = buildChair(MARI_SC); tc.position.set(...MARI_L); st.add(tc);
    // ---- THE BARS + TAGS ----
    for (const side of ["R", "L"] as const) {
      const g = this.bars[side], sd = side === "R" ? -1 : 1, Bb = new Batch(0.22);
      const c = side === "R" ? SX_PAL.barR : SX_PAL.barL, dk = side === "R" ? SX_PAL.barRDk : SX_PAL.barLDk;
      Bb.add(place(rbox(BAR_W, 0.05, 0.05, 0.015), 0, 0, 0), c, "gloss");
      for (const e of [-1, 1]) Bb.add(place(rbox(0.035, 0.058, 0.058, 0.014), e * (BAR_W / 2 - 0.0175), 0, 0), dk, "gloss");
      Bb.add(place(rbox(0.07, 0.056, 0.056, 0.016), 0, 0, 0), dk, "gloss");                                 // the grip band
      for (const x of [sd * BAR_W / 2, -sd * 0.55 * BAR_W / 2]) { Bb.add(torusZ(0.012, 0.004, x, -0.036, 0, 16, 8), "#d8a83a", "brass"); Bb.add(cylY(0.004, 0.012, x, -0.028, 0, 6), "#d8a83a", "brass"); }
      Bb.add(cylX(0.011, TAG_OUT - TAG_D / 2 + 0.01, sd * (BAR_W / 2 + (TAG_OUT - TAG_D / 2) / 2), 0, 0, 10), SX_PAL.woodDk);   // the tag stub
      Bb.build(g); r.add(g);
      const tg = this.tags[side], tb = new Batch(0.2);
      tb.add(cylZ(TAG_D / 2, 0.022, 0, 0, -0.012, 40), INK, "gloss"); tb.build(tg);
      const face = new THREE.Mesh(new THREE.CircleGeometry(TAG_D / 2, 48), new THREE.MeshBasicMaterial({ map: tagTex(side), toneMapped: true }));
      face.position.z = 0.0005; face.layers.set(NOINK); tg.add(face); r.add(tg);
    }
    // ---- THE STRINGS ----
    for (let i = 0; i < 4; i++) {
      const mat = new THREE.MeshBasicMaterial({ color: SX_PAL.string, fog: false });
      const m = new THREE.Mesh(cylY(0.0042, 1, 0, 0.5, 0, 6), mat); m.layers.set(NOINK); this.strings.push({ m, mat }); r.add(m);
    }
    // ---- THE PADLOCK (body centred at the group origin; the shackle pivots about its right leg) ----
    const Bl = new Batch(0.25);
    Bl.add(place(rbox(0.17, 0.14, 0.07, 0.03), 0, 0, 0), SX_PAL.lock, "brass");
    Bl.add(place(rbox(0.178, 0.022, 0.076, 0.009), 0, 0.045, 0), SX_PAL.lockDk, "brass");
    Bl.add(place(rbox(0.178, 0.022, 0.076, 0.009), 0, -0.045, 0), SX_PAL.lockDk, "brass");
    Bl.add(cylZ(0.022, 0.01, 0, -0.002, 0.036, 20), "#5a4018", "matte"); Bl.add(boxG(0.012, 0.03, 0.01, 0, -0.022, 0.036), "#2a1a10", "matte");
    Bl.add(cylZ(0.009, 0.012, 0, -0.002, 0.038, 12), "#1a1008", "matte");
    Bl.build(this.lock);
    const Bs = new Batch(0.25), R0 = 0.05, legH = 0.06;
    const arc = new THREE.TorusGeometry(R0, 0.014, 10, 24, Math.PI); arc.translate(-R0, 0.07 + legH, 0);
    Bs.add(arc, "#e8e4dc", "chrome"); Bs.add(cylY(0.014, legH + 0.01, 0, 0.07 + legH / 2, 0, 12), "#e8e4dc", "chrome"); Bs.add(cylY(0.014, legH + 0.01, -2 * R0, 0.07 + legH / 2, 0, 12), "#e8e4dc", "chrome");
    Bs.build(this.shackle); this.shackle.position.set(R0, 0, 0); this.lock.add(this.shackle);
    const glow = new THREE.Mesh(new THREE.PlaneGeometry(0.4, 0.4), this.lockGlow = new THREE.MeshBasicMaterial({ color: "#fff0b0", map: ctex("sx_softglow", 128, 128, (g) => { const gr = g.createRadialGradient(64, 64, 0, 64, 64, 64); gr.addColorStop(0, "rgba(255,255,255,1)"); gr.addColorStop(0.4, "rgba(255,255,255,0.35)"); gr.addColorStop(1, "rgba(255,255,255,0)"); g.fillStyle = gr; g.fillRect(0, 0, 128, 128); }), transparent: true, opacity: 0, blending: THREE.AdditiveBlending, depthWrite: false }));
    glow.position.z = -0.04; glow.layers.set(NOINK); this.lock.add(glow);
    r.add(this.lock);
    r.traverse((m) => { m.frustumCulled = false; if ((m as THREE.Mesh).isMesh && !m.layers.isEnabled(NOINK)) { (m as THREE.Mesh).castShadow = true; (m as THREE.Mesh).receiveShadow = true; } });
  }
  update(bars: Record<"R" | "L", Bar>, tags: Record<"R" | "L", V3>, M: Mari, Lk: Lock, glowH: number, glowF: number, _f: number) {
    for (const side of ["R", "L"] as const) {
      const b = bars[side]; this.bars[side].position.set(...b.C); this.bars[side].rotation.z = b.ang;
      this.tags[side].position.set(...tags[side]); this.tags[side].rotation.z = b.ang * 0.4;
    }
    const eye = (p: V3, ang: number): V3 => [p[0] + 0.036 * Math.sin(ang), p[1] - 0.036 * Math.cos(ang), p[2]];
    const seg: [V3, V3, number][] = [[eye(bars.R.hand, bars.R.ang), M.handR, glowH], [eye(bars.R.foot, bars.R.ang), M.footR, glowF], [eye(bars.L.hand, bars.L.ang), M.handL, 0], [eye(bars.L.foot, bars.L.ang), M.footL, 0]];
    const gold = new THREE.Color(2.6, 1.9, 0.6), cream = new THREE.Color(SX_PAL.string);
    seg.forEach(([a, b, gl], i) => {
      const S = this.strings[i], A = new THREE.Vector3(...a), d = new THREE.Vector3(...b).sub(A), L = d.length();
      S.m.position.copy(A); S.m.scale.set(1 + 1.6 * gl, Math.max(1e-3, L), 1 + 1.6 * gl);
      S.m.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), d.normalize());
      S.mat.color.copy(cream).lerp(gold, gl);
    });
    // the padlock: pops in open, snaps shut on "locks", rides the bar
    const sc = Lk.pop, shut = Math.min(1, Lk.shut), over = Math.max(0, Lk.shut - 1);
    this.lock.visible = sc > 0.005;
    this.lock.position.set(Lk.C[0], Lk.C[1], Lk.C[2] + 0.02); this.lock.rotation.z = Lk.ang;
    const k = 1.25 * sc; this.lock.scale.set(k * (1 + 0.6 * over), k * (1 - 0.6 * over), k);
    this.shackle.position.y = 0.055 * (1 - shut); this.shackle.rotation.y = 1.25 * (1 - shut);
    this.lockGlow.opacity = 0.8 * Lk.glint;
  }
}
