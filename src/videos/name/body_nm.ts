// OWNER: agent b (interior / props). THE GAG MACHINES of "Name Gone" (body.ts holds the contracts + the Body class; every animated value
// arrives as a plain number from story / body contracts, so each class is a pure function of what it is given):
//   PARTY   Grill (a round black kettle on 3 legs, the lid tilted open behind, round PATTIES + tomato slices + a pepper ring on the grate,
//           a warm ember glow), Bulbs (round warm bulbs + sockets every ~0.35 m on sets' YARD_WIRES: steady), Picnic (a wooden A-frame table
//           + benches, a red-white gingham cloth, a round frosted cake, striped paper cups, a bowl of round chips, a plate stack)
//   ROOM    Mirror (a gold rounded frame, round bulbs on 3 sides, plain pale glass with one soft sheen, a little dressing shelf), ServeSign
//           (THE "NOW SERVING" box on its POLE: rolling amber blur -> "YOU" pop, a brass DING bell on top), Dispenser (a red round deli
//           ticket wheel on a post, a short flat paper tab), EarDoor (a ROUND plank hatch on its hinge: brass studs + straps + a big brass
//           PORTHOLE), MailSlot (a brass letterbox + its flap), Tray (a wire letter tray on a bracket, the cream "UNREAD" plate, dust fuzz +
//           dust bunnies + a cobweb), Cabinet (an olive 3-drawer cabinet: the top drawer slides out + slams, the green "SAVED ✓" stamp),
//           WorkLamp (a cream enamel shade on its cord + pull chain, the bulb), Spotlight (a black theatre spot on a ceiling pipe rail: yoke,
//           fins, barn doors, the lens goes hot-white).
// Nothing reads as text except "NOW SERVING", "YOU", "UNREAD", "SAVED ✓". Nothing pops (every appearance is scaled / faded in).
import * as THREE from "three";
import { NOINK } from "../bridge/ink";
import { ctex } from "../bridge/paint";
import { NM_PAL, V3 } from "./story";
import { Batch, cylY, cylX, cylZ, sph, rod3, boxG, glassMesh, torusZ } from "./body_mat";
import { rbox } from "./body_kit";
import { mk, texMat, colMat, hotMat, rrShape, extrude, lathe, fxCard, glowDot, cl01, Dyn, put } from "./body_nmkit";
import {
  serveFaceTex, rollTex, youTex, unreadTex, savedTex, ginghamTex, glassTex, doorTex, dustTex, webTex, spotDotTex, stripeTex, woodTex, cakeTex, blankTex,
  SERVE_PX, SERVE_WIN, INK,
} from "./body_nmart";

const P = NM_PAL;
const TAU = Math.PI * 2;
const fuzzTex = () => ctex("nm_fuzz", 128, 128, (g) => {
  for (let i = 0; i < 160; i++) {
    const a = (i * 2.399) % TAU, r = Math.sqrt((i + 0.5) / 160) * 50, x = 64 + Math.cos(a) * r, y = 64 + Math.sin(a) * r;
    g.beginPath(); g.arc(x, y, 7 + (i % 5), 0, TAU); g.fillStyle = `rgba(${140 + (i % 7) * 8},${136 + (i % 7) * 8},${138 + (i % 7) * 8},0.55)`; g.fill();
  }
});

// ============================================================ THE PARTY
/** THE GRILL: group origin = the grill's floor centre (GRILL_C); the grate at GRILL_H */
export class Grill {
  root = new THREE.Group();
  private ember: THREE.Mesh;
  constructor(C: V3, R: number, H: number) {
    const g = this.root; g.position.set(...C);
    const B = new Batch(0.12), rim = H + 0.015;
    // the kettle bowl (a hemisphere, open at the top) + its rolled rim
    const bowl: [number, number][] = []; for (let i = 0; i <= 14; i++) { const a = (i / 14) * (Math.PI / 2); bowl.push([R * Math.sin(a), rim - R * Math.cos(a)]); }
    B.add(lathe(bowl, 40), P.grill, "gloss", THREE.DoubleSide);
    B.add(put(new THREE.TorusGeometry(R, 0.014, 8, 48), 0, rim, 0, Math.PI / 2), "#3a3a44", "gloss");
    // side handles (short wooden grips on little brackets)
    for (const s of [-1, 1]) { B.add(rod3([s * (R + 0.005), rim - 0.07, -0.05], [s * (R + 0.06), rim - 0.07, -0.05], 0.008), "#8a8a96", "chrome"); B.add(rod3([s * (R + 0.005), rim - 0.07, 0.05], [s * (R + 0.06), rim - 0.07, 0.05], 0.008), "#8a8a96", "chrome"); B.add(rod3([s * (R + 0.06), rim - 0.07, -0.07], [s * (R + 0.06), rim - 0.07, 0.07], 0.016), "#8a5a32", "paint"); }
    // three short splayed legs + the ash pan + two little wheels
    for (let i = 0; i < 3; i++) {
      const a = (i / 3) * TAU + Math.PI / 2, top: V3 = [Math.cos(a) * R * 0.62, rim - R * 0.8, Math.sin(a) * R * 0.62], foot: V3 = [Math.cos(a) * R * 1.1, 0.03, Math.sin(a) * R * 1.1];
      B.add(rod3(top, foot, 0.014), "#3a3a44", "chrome"); B.add(sph(0.026, foot[0], 0.026, foot[2]), "#1a1a20", "rubber");
    }
    B.add(cylY(R * 0.62, 0.02, 0, 0.3, 0, 32), "#6a6a76", "chrome");
    // the grate (chrome ring + bars) + the food: round patties, tomato slices, a pepper ring (NO sausages, NO corn)
    const gy = H; B.add(put(new THREE.TorusGeometry(R * 0.93, 0.006, 6, 48), 0, gy, 0, Math.PI / 2), "#c8ccd4", "chrome");
    for (let i = -6; i <= 6; i++) { const x = (i / 6.5) * R * 0.92, hz = Math.sqrt(Math.max(0, (R * 0.93) ** 2 - x * x)); if (hz > 0.02) B.add(rod3([x, gy, -hz], [x, gy, hz], 0.004, 6), "#c8ccd4", "chrome"); }
    for (const [x, z] of [[-0.12, 0.04], [0.02, -0.1], [0.12, 0.06]] as [number, number][]) { B.add(cylY(0.072, 0.032, x, gy + 0.02, z, 24), "#6a3a22", "matte"); B.add(cylY(0.074, 0.008, x, gy + 0.037, z, 24), "#8a4a2a", "matte"); }
    for (const [x, z] of [[-0.04, 0.13], [0.16, -0.08]] as [number, number][]) B.add(cylY(0.045, 0.014, x, gy + 0.011, z, 20), "#e0403a", "gloss");
    B.add(put(new THREE.TorusGeometry(0.04, 0.012, 8, 20), -0.13, gy + 0.012, -0.11, Math.PI / 2), "#4ab04a", "gloss");
    // the lid: tilted open BEHIND the bowl (hinged at the back rim), a vent + a knob on top
    const lid = new THREE.Group(); lid.position.set(0, rim, -R - 0.01); lid.rotation.x = -1.78; g.add(lid);
    const LB = new Batch(0.12), dome: [number, number][] = []; for (let i = 0; i <= 12; i++) { const a = (i / 12) * (Math.PI / 2); dome.push([R * 1.01 * Math.cos(a), R * 0.92 * Math.sin(a)]); }
    const dg = lathe(dome, 40); dg.translate(0, 0, R + 0.01); LB.add(dg, P.grill, "gloss", THREE.DoubleSide);
    LB.add(put(new THREE.TorusGeometry(R * 1.01, 0.012, 8, 48), 0, 0, R + 0.01, Math.PI / 2), "#3a3a44", "gloss");
    LB.add(cylY(0.05, 0.02, 0, R * 0.92 + 0.005, R + 0.01, 20), "#c8ccd4", "chrome"); LB.add(cylY(0.025, 0.05, 0, R * 0.92 + 0.035, R + 0.01, 16), "#8a5a32", "paint");
    LB.build(lid);
    B.build(g);
    // the ember glow under the grate (a hot disc: warm, steady)
    this.ember = mk(new THREE.CircleGeometry(R * 0.85, 32), hotMat("#ff7a2a", 1.5), false); this.ember.rotation.x = -Math.PI / 2; this.ember.position.y = gy - 0.06; g.add(this.ember);
    g.traverse((o) => { o.frustumCulled = false; });
  }
}

/** THE STRING-LIGHT BULBS on given wire polylines (world): round warm bulbs every `step` m, each hanging 0.07 m under its socket */
export const bulbPoints = (wires: V3[][], step = 0.35): { socket: V3; bulb: V3 }[] => {
  const out: { socket: V3; bulb: V3 }[] = [];
  for (const W of wires) {
    const L: number[] = [0]; for (let i = 1; i < W.length; i++) L.push(L[i - 1] + Math.hypot(W[i][0] - W[i - 1][0], W[i][1] - W[i - 1][1], W[i][2] - W[i - 1][2]));
    const tot = L[L.length - 1], n = Math.max(1, Math.floor(tot / step)), pad = (tot - (n - 1) * step) / 2;
    for (let k = 0; k < n; k++) {
      const d = pad + k * step; let i = 1; while (i < W.length - 1 && d > L[i]) i++;
      const u = (d - L[i - 1]) / Math.max(1e-6, L[i] - L[i - 1]), A = W[i - 1], Bq = W[i];
      const p: V3 = [A[0] + (Bq[0] - A[0]) * u, A[1] + (Bq[1] - A[1]) * u, A[2] + (Bq[2] - A[2]) * u];
      out.push({ socket: [p[0], p[1] - 0.025, p[2]], bulb: [p[0], p[1] - 0.075, p[2]] });
    }
  }
  return out;
};
export class Bulbs {
  root = new THREE.Group();
  constructor(pts: { socket: V3; bulb: V3 }[]) {
    const B = new Batch(0.1), gs: THREE.BufferGeometry[] = [];
    for (const p of pts) {
      B.add(cylY(0.014, 0.04, p.socket[0], p.socket[1], p.socket[2], 10), "#2a2230", "rubber");
      const s = new THREE.SphereGeometry(0.036, 14, 10); s.scale(1, 1.12, 1); s.translate(...p.bulb); gs.push(s);
    }
    B.build(this.root, false);
    for (const s of gs) this.root.add(mk(s, hotMat(P.bulb, 1.35), false));
    this.root.traverse((o) => { o.frustumCulled = false; });
  }
}

/** THE PICNIC TABLE (group origin = PICNIC_C on the lawn; long axis x): the table, benches, gingham, a cake, cups, chips, plates */
export class Picnic {
  root = new THREE.Group();
  constructor(C: V3) {
    const g = this.root; g.position.set(...C);
    const B = new Batch(0.15), wood = "#c8945a", woodDk = "#a8743e", TW = 1.7, TD = 0.8, TH = 0.75;
    // the A-frame legs (both ends) + the bench rails + the benches
    for (const sx of [-1, 1]) {
      const x = sx * (TW / 2 - 0.22);
      for (const sz of [-1, 1]) B.add(rod3([x, TH - 0.04, sz * 0.18], [x, 0.02, sz * 0.72], 0.03, 8), woodDk, "matte");
      B.add(boxG(0.07, 0.06, 1.5, x, 0.4, 0), woodDk, "matte");
    }
    for (const sz of [-1, 1]) for (let k = 0; k < 2; k++) B.add(rbox(TW, 0.045, 0.12, 0.012), wood, "matte").translate(0, 0.45, sz * (0.56 + k * 0.13));
    B.build(g);
    // the gingham cloth (draped over the top: a shallow box) + the table top under it
    const top = mk(rbox(TW + 0.04, 0.05, TD + 0.04, 0.012), texMat(woodTex("tbl", wood), 0.12)); top.position.y = TH - 0.025; g.add(top);
    const gt = ginghamTex(); const gmap = gt.clone(); gmap.repeat.set(3, 1.6); gmap.needsUpdate = true;
    const cloth = mk(boxG(TW * 0.86, 0.16, TD + 0.1, 0, TH - 0.07, 0), texMat(gmap, 0.16)); g.add(cloth);
    // on the cloth (y = TH + 0.01): a round frosted cake, striped paper cups, a bowl of round chips, a plate stack
    const y0 = TH + 0.011, K = new Batch(0.2);
    const cake = mk(cylY(0.16, 0.14, -0.15, y0 + 0.07, 0.02, 40), [texMat(cakeTex(), 0.2), colMat("#ff9ab8", {}, 0.2), colMat("#ff9ab8", {}, 0.2)]); g.add(cake);
    K.add(cylY(0.2, 0.012, -0.15, y0 + 0.006, 0.02, 40), "#ffffff", "gloss");
    for (let i = 0; i < 7; i++) { const a = (i / 7) * TAU; K.add(sph(0.018, -0.15 + Math.cos(a) * 0.1, y0 + 0.155, 0.02 + Math.sin(a) * 0.1), "#d8202a", "gloss"); }
    K.add(sph(0.03, -0.15, y0 + 0.16, 0.02, 1, 0.7, 1), "#ffffff", "gloss");
    const bowl: [number, number][] = []; for (let i = 0; i <= 8; i++) { const a = (i / 8) * (Math.PI / 2); bowl.push([0.04 + 0.1 * Math.sin(a), y0 + 0.1 - 0.1 * Math.cos(a)]); }
    K.add(lathe(bowl, 28).translate(0.38, 0, -0.08), "#3ab0a0", "gloss", THREE.DoubleSide);
    for (let i = 0; i < 16; i++) { const a = i * 2.4, r = 0.075 * Math.sqrt((i + 0.5) / 16); K.add(sph(0.026, 0.38 + Math.cos(a) * r, y0 + 0.095 + (i % 3) * 0.008, -0.08 + Math.sin(a) * r, 1, 0.3, 1, 10), "#ffcc4a", "matte"); }
    for (let k = 0; k < 4; k++) K.add(cylY(0.1, 0.008, 0.62, y0 + 0.006 + k * 0.01, 0.15, 28), "#ffffff", "gloss");
    K.build(g);
    const cupG = lathe([[0.001, 0], [0.032, 0], [0.042, 0.11], [0.045, 0.112], [0.04, 0.112], [0.03, 0.01]], 20);
    const cupM = texMat(stripeTex("cup", "#e0403a", "#ffffff", 10), 0.2, { side: THREE.DoubleSide });
    for (const [x, z] of [[0.12, 0.2], [0.2, 0.08], [-0.48, -0.16], [-0.58, 0.12]] as [number, number][]) { const c = mk(cupG.clone(), cupM); c.position.set(x, y0, z); g.add(c); }
    g.traverse((o) => { o.frustumCulled = false; });
  }
}

// ============================================================ THE REHEARSAL ROOM
/** the mirror's bulb centres in the frame plane (local x, y): 5 a side, 4 across the top */
export const MIRROR_FW = 0.13;
export const mirrorBulbLocal = (w: number, h: number): [number, number][] => {
  const o: [number, number][] = [], fw = MIRROR_FW;
  for (let i = 0; i < 5; i++) { const y = -h / 2 + 0.1 + (i * (h - 0.2)) / 4; o.push([-w / 2 - fw / 2, y], [w / 2 + fw / 2, y]); }
  for (let i = 0; i < 4; i++) o.push([-w / 2 + 0.16 + (i * (w - 0.32)) / 3, h / 2 + fw / 2]);
  return o;
};
/** THE DRESSING MIRROR: group origin = the glass centre (MIRROR_C), the glass facing +z; bulbs on the top + both sides */
export class Mirror {
  root = new THREE.Group();
  readonly bulbs: V3[] = [];
  constructor(C: V3, w: number, h: number) {
    const g = this.root; g.position.set(...C);
    const fw = MIRROR_FW, s = rrShape(w + 2 * fw, h + 2 * fw, 0.12), hole = rrShape(w, h, 0.05); s.holes.push(hole as unknown as THREE.Path);
    const frame = mk(extrude(s, 0.07, 0.018), colMat(P.mirrorFrame, { shininess: 70, specular: new THREE.Color(0.6, 0.5, 0.3) }, 0.2)); frame.position.z = -0.005; g.add(frame);
    const back = mk(new THREE.PlaneGeometry(w + 0.02, h + 0.02), colMat("#2a1a2e")); back.position.z = -0.04; g.add(back);
    const glass = mk(new THREE.PlaneGeometry(w, h), texMat(glassTex(), 0.3, { shininess: 90, specular: new THREE.Color(0.4, 0.4, 0.45) }), false); glass.position.z = -0.012; g.add(glass);
    // round bulbs (+ little brass cups) on the frame: 5 a side, 4 across the top
    const B = new Batch(0.2), bulbG: THREE.BufferGeometry[] = [];
    const add = (x: number, y: number) => { B.add(cylZ(0.04, 0.02, x, y, 0.04, 16), P.brass, "brass"); const b = new THREE.SphereGeometry(0.042, 16, 12); b.translate(x, y, 0.07); bulbG.push(b); this.bulbs.push([C[0] + x, C[1] + y, C[2] + 0.07]); };
    for (const [x, y] of mirrorBulbLocal(w, h)) add(x, y);
    // the little dressing shelf under the mirror (+ 2 brackets)
    const sy = -h / 2 - fw - 0.03; B.add(rbox(w + 0.5, 0.04, 0.3, 0.01).translate(0, sy, 0.12), "#b8844a", "paint");
    for (const sx of [-1, 1]) B.add(boxG(0.03, 0.16, 0.22, sx * (w / 2 + 0.05), sy - 0.1, 0.08), P.brass, "brass");
    B.build(g);
    for (const b of bulbG) g.add(mk(b, hotMat(P.mirrorBulb, 1.7), false));
    g.traverse((o) => { o.frustumCulled = false; });
  }
}

/** THE "NOW SERVING" SIGN on its pole + the DING bell: group origin = the sign centre (SERVE_C); the pole down to the floor */
export class ServeSign {
  root = new THREE.Group();
  private sign = new THREE.Group(); private roll: THREE.Mesh; private you: THREE.Mesh; private rollMap: THREE.Texture; private bell = new THREE.Group(); private face: THREE.Mesh; private bellY: number;
  readonly window: V3;
  constructor(C: V3, poleL: V3, w: number, h: number) {
    const g = this.root; g.position.set(...C); g.add(this.sign);
    const B = new Batch(0.12), d = 0.1;
    // the pole (floor -> the sign), a weighted round base, a collar
    const bot = -h / 2 - 0.01, py = poleL[1] - C[1];
    B.add(cylY(0.026, bot - py, poleL[0] - C[0], (bot + py) / 2, poleL[2] - C[2], 14), "#c8ccd4", "chrome");
    B.add(lathe([[0.001, 0], [0.2, 0], [0.2, 0.025], [0.17, 0.05], [0.04, 0.06], [0.001, 0.06]], 32).translate(poleL[0] - C[0], py, poleL[2] - C[2]), "#2a2230", "gloss");
    B.add(cylY(0.045, 0.06, 0, bot - 0.02, 0, 16), P.brass, "brass");
    B.build(g);
    // the box + its painted face
    const SB = new Batch(0.12); SB.add(rbox(w, h, d, 0.05), "#1a1424", "gloss"); SB.build(this.sign);
    this.face = mk(new THREE.PlaneGeometry(w * 0.985, h * 0.975), texMat(serveFaceTex(), 0.55)); this.face.position.z = d / 2 + 0.002; this.sign.add(this.face);
    const W = SERVE_WIN, ww = (W.w / SERVE_PX.w) * w * 0.985, wh = (W.h / SERVE_PX.h) * h * 0.975;
    const wx = ((W.x + W.w / 2) / SERVE_PX.w - 0.5) * w * 0.985, wy = (0.5 - (W.y + W.h / 2) / SERVE_PX.h) * h * 0.975;
    this.window = [C[0] + wx, C[1] + wy, C[2] + d / 2 + 0.006];
    this.rollMap = rollTex().clone(); this.rollMap.repeat.set(1, 0.34); this.rollMap.needsUpdate = true;
    this.roll = mk(new THREE.PlaneGeometry(ww * 0.96, wh * 0.92), new THREE.MeshBasicMaterial({ map: this.rollMap, toneMapped: false, transparent: true, color: new THREE.Color(1.2, 1.2, 1.2) }), false);
    this.roll.position.set(wx, wy, d / 2 + 0.004); this.roll.layers.set(NOINK); this.sign.add(this.roll);
    this.you = fxCard(ww * 0.98, ww * 0.98 * (400 / 1024), youTex(), { add: true, hot: 1.6, order: 6 }); this.you.position.set(wx, wy, d / 2 + 0.008); this.sign.add(this.you);
    // the DING bell on top (a brass dome on a little stand)
    const BB = new Batch(0.2); BB.add(lathe([[0.001, 0.075], [0.03, 0.07], [0.06, 0.04], [0.075, 0.005], [0.08, 0], [0.001, 0]], 28), P.brass, "brass", THREE.DoubleSide); BB.add(sph(0.016, 0, 0.085, 0), "#c8ccd4", "chrome");
    BB.add(cylY(0.09, 0.016, 0, -0.008, 0, 28), "#2a2230", "gloss"); BB.build(this.bell); this.bellY = h / 2 + 0.016; this.bell.position.set(w * 0.3, this.bellY, 0); this.sign.add(this.bell);
    g.traverse((o) => { o.frustumCulled = false; });
  }
  /** f: frame; flip: the DING envelope (0..1); you: 0..1.12; rollPhase: tiles scrolled */
  update(f: number, flip: number, you: number, rollPhase: number, on = 1) {
    // (cam pass) on: the sign is LIT only while the camera holds on it (C2deli 300-367): dark (no words) during the glides, so its words are
    // never cut by a frame edge
    const fm = this.face.material as THREE.MeshPhongMaterial;
    if (!fm.transparent) { fm.transparent = true; fm.needsUpdate = true; }
    fm.opacity = on; this.face.visible = on > 0.01;
    this.sign.rotation.z = 0.035 * flip * Math.sin(f * 1.9);
    this.bell.rotation.z = 0.3 * flip * Math.sin(f * 2.6); this.bell.position.y = this.bellY + 0.012 * flip;
    this.rollMap.offset.y = -rollPhase;
    const show = 1 - cl01(you / 0.6);
    this.roll.visible = show * on > 0.01; (this.roll.material as THREE.MeshBasicMaterial).opacity = show * on; (this.roll.material as THREE.MeshBasicMaterial).color.setScalar(1.2 + 1.6 * flip);
    this.you.visible = you > 0.005 && on > 0.5; this.you.scale.setScalar(Math.max(0.001, you));
    (this.face.material as THREE.MeshPhongMaterial).emissive.setScalar(0.55 + 0.5 * flip);
  }
}

/** THE TICKET DISPENSER: a red round deli wheel (facing +z) on a post; group origin = the wheel centre (TICKET_C). tab = local tab centre */
export class Dispenser {
  root = new THREE.Group();
  constructor(C: V3, tab: V3) {
    const g = this.root; g.position.set(...C);
    const B = new Batch(0.18), R = 0.14;
    // a chunky drum housing (red, a grey back cap, ribbed rim), a darker recessed face with the ticket-roll window, a top lip
    B.add(cylZ(R, 0.17, 0, 0, -0.005, 40), P.dispenser, "gloss");
    B.add(cylZ(R * 0.9, 0.05, 0, 0, -0.105, 36), "#5a5a66", "gloss");
    for (let i = 0; i < 3; i++) B.add(put(new THREE.TorusGeometry(R + 0.003, 0.006, 6, 40), 0, 0, -0.06 + i * 0.045), "#b81e2a", "gloss");
    B.add(cylZ(R * 0.78, 0.02, 0, 0, 0.075, 36), "#a8141e", "gloss");
    B.add(rbox(0.13, 0.07, 0.02, 0.012).translate(0, 0.02, 0.086), "#2a1a22", "gloss");
    B.add(rbox(0.11, 0.05, 0.01, 0.01).translate(0, 0.02, 0.094), "#fff4dc", "paint");
    B.add(rbox(0.2, 0.03, 0.08, 0.012).translate(0, R - 0.005, 0.02), "#b81e2a", "gloss");
    // the slot lip at the lower right, where the tab comes out
    const lx = tab[0] - C[0], ly = tab[1] - C[1], lz = tab[2] - C[2];
    B.add(rbox(0.05, 0.018, 0.08, 0.006).translate(lx - 0.025, ly - 0.004, lz - 0.02), "#7a1018", "gloss");
    // the post + base
    B.add(cylY(0.026, C[1] - R + 0.01, 0, -(C[1] + R) / 2 + 0.005, -0.03, 12), "#c8ccd4", "chrome");
    B.add(rbox(0.09, 0.05, 0.12, 0.012).translate(0, -R - 0.005, -0.03), "#2a2230", "gloss");
    B.add(lathe([[0.001, 0], [0.17, 0], [0.17, 0.02], [0.13, 0.045], [0.001, 0.05]], 28).translate(0, -C[1], -0.03), "#2a2230", "gloss");
    B.build(g);
    // the short flat paper tab (cream, never long)
    const t = mk(rbox(0.07, 0.006, 0.045, 0.002), colMat(P.ticket, {}, 0.3)); t.position.set(lx + 0.01, ly - 0.004, lz - 0.02); t.rotation.z = -0.25; g.add(t);
    g.traverse((o) => { o.frustumCulled = false; });
  }
}

/** THE EAR DOOR: a ROUND plank hatch in the right wall (its faces along x), hinged at its +z edge. pivot = world hinge point; the leaf
 *  extends toward -z; rotation.y = the swing (positive = into the room, -x). portholeY = the porthole centre height above the door centre. */
export class EarDoor {
  root = new THREE.Group();
  constructor(pivot: V3, D: number, portholeY: number, winR: number) {
    const g = this.root; g.position.set(...pivot);
    const r = D / 2, th = 0.07, leaf = new THREE.Group(); leaf.position.z = -r; g.add(leaf);    // leaf centre (local)
    const s = new THREE.Shape(); s.absarc(0, 0, r, 0, TAU, false);
    const hole = new THREE.Path(); hole.absarc(0, portholeY, winR + 0.005, 0, TAU, true); s.holes.push(hole);
    const geo = extrude(s, th, 0.015); geo.rotateY(Math.PI / 2);
    // UVs from the plane position (u along z, v along y) so the planks run vertically on both faces
    const p = geo.getAttribute("position"), uv = new Float32Array(p.count * 2);
    for (let i = 0; i < p.count; i++) { uv[i * 2] = 0.5 - p.getZ(i) / D; uv[i * 2 + 1] = 0.5 + p.getY(i) / D; }
    geo.setAttribute("uv", new THREE.BufferAttribute(uv, 2));
    leaf.add(mk(geo, texMat(doorTex(), 0.16)));
    const B = new Batch(0.18), x = -th / 2 - 0.004;
    // the brass porthole ring (both faces) + rivets round the door rim + two iron hinge straps + a ring pull
    for (const sx of [-1, 1]) B.add(put(new THREE.TorusGeometry(winR + 0.02, 0.026, 12, 40), sx * (th / 2 + 0.006), portholeY, 0, 0, Math.PI / 2), P.brass, "brass");
    for (let i = 0; i < 16; i++) { const a = (i / 16) * TAU; B.add(sph(0.018, x, Math.sin(a) * (r - 0.06), Math.cos(a) * (r - 0.06), 0.6, 1, 1, 10), P.brass, "brass"); }
    for (const y of [-0.38, 0.38]) { const hz = Math.sqrt(r * r - y * y); B.add(rbox(0.012, 0.07, hz + 0.1, 0.006).translate(x, y, hz - (hz + 0.1) / 2), "#3a3040", "gloss"); B.add(cylY(0.028, 0.12, x + 0.01, y, hz - 0.02, 12), "#3a3040", "gloss"); }
    B.add(put(new THREE.TorusGeometry(0.06, 0.012, 8, 24), x - 0.015, -0.05, -r + 0.16, 0, Math.PI / 2), P.brass, "brass");
    B.add(sph(0.025, x - 0.005, 0.01, -r + 0.16, 0.6, 1, 1), P.brass, "brass");
    B.build(leaf);
    // the porthole glass (pale, see-through: the ear hall behind)
    const gl = glassMesh(new THREE.CircleGeometry(winR + 0.01, 40), "#dff0ff", 0.22, 0.6); gl.rotation.y = Math.PI / 2; gl.position.set(0, portholeY, 0); leaf.add(gl);
    g.traverse((o) => { o.frustumCulled = false; });
  }
  set angle(a: number) { this.root.rotation.y = a; }
}

/** THE MAIL SLOT: a brass letterbox plate on the right wall (facing -x) + its flap (hinged at the top, swinging into the room) */
export class MailSlot {
  root = new THREE.Group(); private flap = new THREE.Group();
  constructor(C: V3) {
    const g = this.root; g.position.set(...C);
    const B = new Batch(0.2); B.add(rbox(0.03, 0.15, 0.36, 0.012).translate(0.005, 0, 0), P.brass, "brass"); B.add(boxG(0.02, 0.05, 0.27, -0.008, 0, 0), "#1a1018", "matte"); B.build(g);
    this.flap.position.set(-0.016, 0.03, 0); g.add(this.flap);
    const F = new Batch(0.22); F.add(rbox(0.012, 0.066, 0.29, 0.005).translate(0, -0.033, 0), "#e8c060", "brass"); F.add(rod3([-0.012, -0.045, -0.04], [-0.012, -0.045, 0.04], 0.007), "#c89a3a", "brass"); F.build(this.flap);
    g.traverse((o) => { o.frustumCulled = false; });
  }
  set open(k: number) { this.flap.rotation.z = -1.15 * k; }
}

/** THE "UNREAD" TRAY: a wire letter tray on a wall bracket, yawed `yaw` toward the room's front; its cream "UNREAD" plate hangs on the front
 *  rim; dust fuzz on the rims, 3 dust bunnies, a cobweb in the back corner. Group origin = TRAY_C. label = world plate centre. */
export const TRAY_YAW = 0.32, TRAY_D = 0.34, UNREAD_W = 0.62, UNREAD_H = 0.23;
export class Tray {
  root = new THREE.Group();
  private dust: THREE.Mesh[] = []; private bunnies: THREE.Sprite[] = []; private web: THREE.Mesh; private face: THREE.Mesh;
  readonly label: V3; readonly labelN: V3;
  constructor(C: V3, W: number, wallX: number) {
    const g = this.root; g.position.set(...C); g.rotation.y = TRAY_YAW;
    const B = new Batch(0.2), col = P.tray, hd = TRAY_D / 2, hw = W / 2, y0 = -0.02, yb = 0.1, yf = 0.07, r = 0.0075;
    // the wire frame: bottom rods + rims (back higher, front lower) + uprights + the bracket to the wall
    for (let i = 0; i <= 6; i++) { const z = -hw + (i / 6) * W; B.add(rod3([-hd, y0, z], [hd, y0, z], r, 6), col, "chrome"); }
    for (const x of [-hd, hd]) B.add(rod3([x, y0, -hw], [x, y0, hw], r * 1.4, 6), col, "chrome");
    B.add(rod3([hd, yb, -hw], [hd, yb, hw], r * 1.4, 6), col, "chrome"); B.add(rod3([-hd, yf, -hw], [-hd, yf, hw], r * 1.6, 6), col, "chrome");
    for (const z of [-hw, hw]) { B.add(rod3([-hd, yf, z], [hd, yb, z], r * 1.4, 6), col, "chrome"); for (let k = 0; k <= 4; k++) { const x = -hd + (k / 4) * TRAY_D; B.add(rod3([x, y0, z], [x, yf + ((yb - yf) * k) / 4, z], r, 6), col, "chrome"); } }
    for (let k = 1; k < 8; k++) { const z = -hw + (k / 8) * W; B.add(rod3([-hd, y0, z], [-hd, yf, z], r, 6), col, "chrome"); B.add(rod3([hd, y0, z], [hd, yb, z], r, 6), col, "chrome"); }
    // the bracket: two brass L-arms from the bottom to the wall (in tray-local space; the wall plane is world x = wallX)
    const cy = Math.cos(TRAY_YAW), sy = Math.sin(TRAY_YAW);
    for (const z of [-hw * 0.6, hw * 0.6]) {
      // local point at the wall along local +x from (x, z): world x = C.x + x cy + z sy = wallX -> x = (wallX - C.x - z sy) / cy
      const xw = (wallX - C[0] - z * sy) / cy - 0.01;
      B.add(rod3([0, y0 - 0.02, z], [xw, y0 - 0.02, z], 0.012, 8), P.brass, "brass"); B.add(rod3([xw, y0 - 0.02, z], [xw, y0 + 0.12, z], 0.012, 8), P.brass, "brass");
      B.add(rod3([hd * 0.2, y0 - 0.02, z], [xw, y0 + 0.08, z], 0.009, 8), P.brass, "brass");
    }
    // the plate's two little hanging rings
    for (const z of [-0.18, 0.18]) B.add(put(new THREE.TorusGeometry(0.016, 0.005, 6, 14), -hd - 0.004, yf - 0.012, z, 0, Math.PI / 2), "#c8ccd4", "chrome");
    B.build(g);
    // THE "UNREAD" PLATE (faces local -x), hung just under the front rim
    const ly = yf - 0.028 - UNREAD_H / 2, plate = mk(rbox(0.014, UNREAD_H, UNREAD_W, 0.012), colMat(P.label, {}, 0.3)); plate.position.set(-hd - 0.014, ly, 0); g.add(plate);
    const face = mk(new THREE.PlaneGeometry(UNREAD_W, UNREAD_H), texMat(unreadTex(), 0.5, { transparent: true }), false); face.rotation.y = -Math.PI / 2; face.position.set(-hd - 0.0225, ly, 0); g.add(face); this.face = face;
    const lw = new THREE.Vector3(-hd - 0.0225, ly, 0).applyAxisAngle(new THREE.Vector3(0, 1, 0), TRAY_YAW);
    this.label = [C[0] + lw.x, C[1] + lw.y, C[2] + lw.z];
    const n = new THREE.Vector3(-1, 0, 0).applyAxisAngle(new THREE.Vector3(0, 1, 0), TRAY_YAW); this.labelN = [n.x, n.y, n.z];
    // DUST: fuzz strips along the front + side rims (alpha, NOINK) + 3 dust bunnies (fuzzy grey balls) + the cobweb (back corner, wall side)
    const dt = dustTex();
    const strip = (len: number, x: number, y: number, z: number, ry: number) => { const m = fxCard(len, 0.05, dt, { order: 6 }); m.position.set(x, y + 0.02, z); m.rotation.y = ry; (m.material as THREE.MeshBasicMaterial).toneMapped = true; g.add(m); this.dust.push(m); };
    strip(W, -hd - 0.003, yf, 0, -Math.PI / 2); strip(TRAY_D, 0, (yf + yb) / 2, -hw - 0.003, Math.PI); strip(TRAY_D, 0, (yf + yb) / 2, hw + 0.003, 0);
    const ft = fuzzTex();
    for (const [x, y, z, s] of [[-hd + 0.05, y0 + 0.03, -hw + 0.06, 0.07], [hd - 0.06, y0 + 0.03, hw - 0.07, 0.06], [-hd - 0.02, ly + UNREAD_H / 2 + 0.012, hw * 0.75, 0.05]] as [number, number, number, number][]) {
      const sp = new THREE.Sprite(new THREE.SpriteMaterial({ map: ft, transparent: true, depthWrite: false })); sp.position.set(x, y, z); sp.scale.setScalar(s); sp.layers.set(NOINK); sp.userData.s = s; g.add(sp); this.bunnies.push(sp);
    }
    this.web = fxCard(0.3, 0.3, webTex(), { order: 6 }); (this.web.material as THREE.MeshBasicMaterial).toneMapped = true;
    this.web.position.set(hd - 0.13, yb - 0.11, hw + 0.006); this.web.rotation.set(0, 0, -Math.PI / 2); g.add(this.web);
    g.traverse((o) => { o.frustumCulled = false; });
  }
  /** la = the "UNREAD" text alpha (0 while the camera glides: never a cut word at a frame edge) */
  update(dust: number, web: number, la = 1) {
    for (const m of [this.face.material].flat() as THREE.MeshPhongMaterial[]) m.opacity = la;
    this.face.visible = la > 0.01;
    for (const m of this.dust) { (m.material as THREE.MeshBasicMaterial).opacity = dust; m.visible = dust > 0.01; }
    for (const s of this.bunnies) { s.visible = dust > 0.02; s.scale.setScalar(Math.max(0.001, (s.userData.s as number) * dust)); }
    (this.web.material as THREE.MeshBasicMaterial).opacity = 0.9 * web; this.web.visible = web > 0.01;
  }
}

/** THE FILING CABINET: olive 3-drawer cabinet, the drawer fronts facing -x; group origin = CABINET_L (floor centre). The top drawer slides
 *  out (-x) by `out` m; the "SAVED ✓" stamp on its front. */
export const STAMP_W = 0.5, STAMP_H = 0.2;
export class Cabinet {
  root = new THREE.Group(); private drawer = new THREE.Group(); private stamp: THREE.Mesh; private body = new THREE.Group();
  readonly stampLocal: V3;
  constructor(L: V3, W: number, D: number, H: number, drawerY: number) {
    const g = this.root; g.position.set(...L); g.add(this.body);
    const B = new Batch(0.16), c = P.cabinet, cd = P.cabinetDk, t = 0.025, hx = D / 2, hz = W / 2, dh = 0.38;
    // the carcass: back, sides, top, bottom (open front)
    B.add(boxG(t, H - 0.05, W, hx - t / 2, (H + 0.05) / 2, 0), c, "paint");
    for (const s of [-1, 1]) B.add(boxG(D, H - 0.05, t, 0, (H + 0.05) / 2, s * (hz - t / 2)), c, "paint");
    B.add(rbox(D + 0.02, 0.03, W + 0.02, 0.01).translate(0, H - 0.015, 0), cd, "paint"); B.add(boxG(D, 0.05, W, 0, 0.025, 0), cd, "paint");
    // the dark inside (seen when the top drawer is out)
    B.add(boxG(0.01, dh, W - 2 * t, hx - t - 0.006, drawerY, 0), "#1a1418", "matte");
    // the two lower drawers (static fronts + pulls + blank label holders)
    for (let k = 0; k < 2; k++) {
      const y = drawerY - dh * (k + 1);
      B.add(rbox(0.03, dh - 0.02, W - 0.02, 0.008).translate(-hx + 0.005, y, 0), c, "paint");
      B.add(rod3([-hx - 0.04, y - 0.05, -0.09], [-hx - 0.04, y - 0.05, 0.09], 0.011), "#c8ccd4", "chrome");
      for (const z of [-0.09, 0.09]) B.add(rod3([-hx - 0.01, y - 0.05, z], [-hx - 0.04, y - 0.05, z], 0.008), "#c8ccd4", "chrome");
      B.add(boxG(0.006, 0.07, 0.15, -hx - 0.012, y + 0.08, 0), P.brass, "brass");
    }
    // the front rail above the top drawer (no dark gap under the top)
    B.add(boxG(0.03, H - 0.03 - (drawerY + dh / 2 - 0.01), W - 0.01, -hx + 0.012, (H - 0.03 + drawerY + dh / 2 - 0.01) / 2, 0), c, "paint");
    B.build(this.body);
    for (let k = 0; k < 2; k++) { const lab = mk(new THREE.PlaneGeometry(0.13, 0.055), texMat(blankTex(), 0.2), false); lab.rotation.y = -Math.PI / 2; lab.position.set(-hx - 0.016, drawerY - dh * (k + 1) + 0.08, 0); this.body.add(lab); }
    // THE TOP DRAWER (moves along -x): front + box + folders
    this.drawer.position.set(0, drawerY, 0); g.add(this.drawer);
    const DB = new Batch(0.16), dd = D - 0.08;
    DB.add(rbox(0.035, dh - 0.02, W - 0.02, 0.01).translate(-hx + 0.005, 0, 0), c, "paint");
    DB.add(rod3([-hx - 0.045, -0.118, -0.1], [-hx - 0.045, -0.118, 0.1], 0.012), "#c8ccd4", "chrome");
    for (const z of [-0.1, 0.1]) DB.add(rod3([-hx - 0.01, -0.118, z], [-hx - 0.045, -0.118, z], 0.009), "#c8ccd4", "chrome");
    for (const s of [-1, 1]) DB.add(boxG(dd, dh * 0.7, 0.012, -hx + dd / 2, -dh * 0.12, s * (hz - t - 0.012)), cd, "paint");
    DB.add(boxG(dd, 0.012, W - 2 * t - 0.03, -hx + dd / 2, -dh * 0.45, 0), "#2a2228", "matte");
    const fc = ["#ffd23a", "#ff7a5a", "#5ab8ff", "#7ad06a", "#ff9ac8", "#ffd23a"];
    for (let i = 0; i < 6; i++) { const x = -hx + 0.07 + i * (dd - 0.1) / 5; DB.add(boxG(0.008, dh * 0.62, W - 0.12, x, -dh * 0.12, 0), fc[i], "paint"); DB.add(rbox(0.008, 0.05, 0.12, 0.01).translate(x, dh * 0.2 + 0.02, -0.12 + (i % 3) * 0.12), fc[i], "paint"); }
    DB.build(this.drawer);
    // THE STAMP (faces -x; tilted; pops about its centre)
    this.stampLocal = [-hx - 0.017, 0.045, 0.0];
    this.stamp = mk(new THREE.PlaneGeometry(STAMP_W, STAMP_H), texMat(savedTex(), 0.55, { transparent: true }), false);
    this.stamp.rotation.set(0, -Math.PI / 2, 0); this.stamp.rotateZ(0.12); this.stamp.position.set(...this.stampLocal); this.drawer.add(this.stamp);
    g.traverse((o) => { o.frustumCulled = false; });
  }
  /** out: the drawer pull (m, toward -x); stampK 0..1.12; slam: an impact envelope (the cabinet rattles) */
  update(out: number, stampK: number, slam: number, f: number) {
    this.drawer.position.x = -out;
    this.stamp.visible = stampK > 0.005; this.stamp.scale.setScalar(Math.max(0.001, stampK));
    const w = slam * Math.sin(f * 2.4) * 0.012; this.body.rotation.z = w; this.drawer.rotation.z = w;
  }
}

/** THE WORK LAMP: a cream enamel shade on a cord from the ceiling + a pull chain; group origin = the bulb (WORK_LAMP_C) */
export class WorkLamp {
  root = new THREE.Group(); private bulb: THREE.Mesh; private inner: THREE.Mesh; private chain = new THREE.Group();
  constructor(C: V3, ceil: number) {
    const g = this.root; g.position.set(...C);
    const B = new Batch(0.2);
    B.add(lathe([[0.001, 0.2], [0.035, 0.2], [0.05, 0.16], [0.07, 0.12], [0.16, 0.03], [0.22, -0.03], [0.225, -0.045]], 40), P.lamp, "gloss", THREE.DoubleSide);
    B.add(cylY(0.04, 0.05, 0, 0.12, 0, 16), "#3a3040", "gloss");
    B.add(cylY(0.007, ceil - C[1] - 0.2, 0, (ceil - C[1] + 0.2) / 2, 0, 6), "#241726", "matte");
    B.add(cylY(0.07, 0.03, 0, ceil - C[1] - 0.015, 0, 20), P.lamp, "gloss");
    B.build(g);
    this.inner = mk(lathe([[0.215, -0.04], [0.155, 0.03], [0.065, 0.115], [0.03, 0.14]], 40), new THREE.MeshBasicMaterial({ color: "#fff6d8", side: THREE.DoubleSide, toneMapped: false }), false); g.add(this.inner);
    this.bulb = mk(sph(0.065, 0, 0.01, 0, 1, 1.1, 1, 20), hotMat(P.lampBulb, 2.2), false); g.add(this.bulb);
    // the pull chain (beads) + its handle bead
    this.chain.position.set(0.12, 0.03, 0.05); g.add(this.chain);
    const CB = new Batch(0.2); for (let i = 0; i < 10; i++) CB.add(sph(0.007, 0, -i * 0.022, 0, 1, 1, 1, 8), "#c8ccd4", "chrome"); CB.add(sph(0.022, 0, -0.235, 0, 1, 1.3, 1, 14), P.brass, "brass"); CB.build(this.chain);
    g.traverse((o) => { o.frustumCulled = false; });
  }
  /** on 0..1; tug: the pull-chain jerk envelope */
  update(on: number, tug: number) {
    (this.bulb.material as THREE.MeshBasicMaterial).color.set("#5a5048").lerp(new THREE.Color(P.lampBulb).multiplyScalar(2.2), on);
    (this.inner.material as THREE.MeshBasicMaterial).color.set("#6a6050").lerp(new THREE.Color("#fff2d0").multiplyScalar(1.15), on);
    this.chain.position.y = 0.03 - 0.05 * tug; this.chain.rotation.z = 0.25 * tug;
  }
}

/** THE SPOTLIGHT: a black theatre spot hanging from a ceiling pipe rail (along z) by a clamp + yoke; group origin = the spot body centre
 *  (SPOT_C). aim(world) turns the body; on 0..1.15 heats the lens; kick = the bang-on recoil. */
export class Spotlight {
  root = new THREE.Group(); private yoke = new THREE.Group(); private body = new THREE.Group(); private lens: THREE.Mesh; private glow: THREE.Sprite;
  private C: V3;
  constructor(C: V3, ceil: number, railZ: [number, number]) {
    this.C = C; const g = this.root; g.position.set(...C);
    const B = new Batch(0.12), ry = 0.48;
    // the rail (a black pipe along z) + 2 drop rods to the ceiling + the clamp + the stem
    B.add(cylZ(0.024, railZ[1] - railZ[0], 0, ry, (railZ[0] + railZ[1]) / 2 - C[2], 14), "#2a2a30", "gloss");
    for (const z of railZ) B.add(cylY(0.012, ceil - C[1] - ry, 0, (ceil - C[1] + ry) / 2, z - C[2] + (z === railZ[0] ? 0.08 : -0.08), 8), "#2a2a30", "gloss");
    for (const z of railZ) B.add(cylY(0.05, 0.02, 0, ceil - C[1] - 0.01, z - C[2] + (z === railZ[0] ? 0.08 : -0.08), 14), "#2a2a30", "gloss");
    B.add(rbox(0.07, 0.07, 0.08, 0.01).translate(0, ry, 0), "#3a3a44", "gloss"); B.add(cylY(0.016, 0.2, 0, ry - 0.12, 0, 10), "#3a3a44", "chrome");
    B.build(g);
    // the yoke (a U turning about y) + the body (pitching inside it)
    this.yoke.position.y = ry - 0.22; g.add(this.yoke);
    const Y = new Batch(0.12); Y.add(rbox(0.36, 0.03, 0.04, 0.01).translate(0, 0, 0), "#2a2a30", "gloss");
    for (const s of [-1, 1]) { Y.add(rbox(0.03, 0.24, 0.04, 0.01).translate(s * 0.165, -0.12, 0), "#2a2a30", "gloss"); Y.add(cylX(0.03, 0.03, s * 0.165, -0.22, 0, 14), "#c8ccd4", "chrome"); }
    Y.build(this.yoke);
    this.body.position.y = -0.22; this.yoke.add(this.body);
    const S = new Batch(0.1);   // the body's axis is +z (the lens end)
    S.add(cylZ(0.13, 0.36, 0, 0, 0, 32), "#1e1e24", "gloss");
    for (let i = 0; i < 5; i++) S.add(cylZ(0.142, 0.014, 0, 0, -0.14 + i * 0.035, 32), "#2e2e36", "gloss");
    S.add(cylZ(0.15, 0.05, 0, 0, 0.19, 32), "#2a2a30", "gloss"); S.add(cylZ(0.1, 0.03, 0, 0, -0.195, 24), "#2a2a30", "gloss");
    for (const [x, y, ry2, rx] of [[0, 0.15, 0, -0.5], [0, -0.15, 0, 0.5], [0.15, 0, 0.5, 0], [-0.15, 0, -0.5, 0]] as [number, number, number, number][]) {
      const bd = rbox(x ? 0.012 : 0.26, y ? 0.012 : 0.26, 0.12, 0.004); const m = new THREE.Matrix4().makeRotationFromEuler(new THREE.Euler(rx, ry2, 0)); bd.translate(0, 0, 0.06); bd.applyMatrix4(m); bd.translate(x, y, 0.21); S.add(bd, "#24242a", "gloss");
    }
    S.add(put(new THREE.TorusGeometry(0.05, 0.01, 8, 18), 0, 0.15, -0.05, Math.PI / 2), "#c8ccd4", "chrome");
    S.build(this.body);
    this.lens = mk(new THREE.CircleGeometry(0.115, 36), hotMat("#3a3640", 1), false); this.lens.position.z = 0.216; this.body.add(this.lens);
    this.glow = glowDot("spotlens", "rgba(255,250,230,1)", "rgba(255,220,150,0.35)"); this.glow.position.z = 0.25; this.glow.scale.setScalar(0.001); this.body.add(this.glow);
    g.traverse((o) => { o.frustumCulled = false; });
  }
  update(aim: V3, on: number, kick: number) {
    const bx = aim[0] - this.C[0], by = aim[1] - (this.C[1] + this.yoke.position.y + this.body.position.y), bz = aim[2] - this.C[2];
    this.yoke.rotation.y = Math.atan2(bx, bz);
    this.body.rotation.x = -Math.atan2(by, Math.hypot(bx, bz)) + 0.04 * kick;
    this.body.position.z = -0.025 * kick;
    const k = cl01(on);
    (this.lens.material as THREE.MeshBasicMaterial).color.set("#3a3640").lerp(new THREE.Color("#fff6e0").multiplyScalar(2.6), k).multiplyScalar(1 + 0.4 * Math.max(0, on - 1) / 0.15);
    this.glow.visible = on > 0.01; this.glow.scale.setScalar(Math.max(0.001, 0.55 * Math.min(1.15, on)));
  }
}

/** the yellow "wait here" floor dot (the deli line) */
export const floorDot = (x: number, z: number, d: number) => { const m = mk(new THREE.CircleGeometry(d / 2, 40), texMat(spotDotTex(), 0.25), false); m.rotation.x = -Math.PI / 2; m.position.set(x, 0.004, z); m.receiveShadow = true; return m; };
export { INK };
